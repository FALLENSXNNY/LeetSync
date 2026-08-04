import { z } from 'zod';

import {
  DEVICE_CODE_MAX_POLLS,
  DEVICE_CODE_POLL_INTERVAL_MS,
  GITHUB_ACCESS_TOKEN_URL,
  GITHUB_CLIENT_ID,
  GITHUB_DEVICE_CODE_URL,
  GITHUB_OAUTH_SCOPES,
  GITHUB_USER_URL,
} from '@/constants/github';
import { STORAGE_KEYS } from '@/constants/app';
import { AuthenticationError, NetworkError } from '@/lib/errors';
import {
  getStorageItem,
  removeStorageItem,
  setStorageItem,
} from '@/services/storage/storage-service';
import type { User } from '@/types';

const deviceCodeSchema = z.object({
  device_code: z.string(),
  user_code: z.string(),
  verification_uri: z.string(),
  expires_in: z.number(),
  interval: z.number(),
});

const tokenResponseSchema = z.object({
  access_token: z.string(),
  token_type: z.string(),
  scope: z.string(),
});

const errorResponseSchema = z.object({
  error: z.string(),
  error_description: z.string().optional(),
});

const githubUserSchema = z.object({
  id: z.number(),
  login: z.string(),
  avatar_url: z.string(),
});

interface DeviceCodeResult {
  deviceCode: string;
  userCode: string;
  verificationUri: string;
  interval: number;
}

interface StoredAuth {
  user: User;
  token: string;
}

export async function startDeviceFlow(): Promise<DeviceCodeResult> {
  if (!GITHUB_CLIENT_ID) {
    throw new AuthenticationError(
      'GitHub Client ID is not configured. Set VITE_GITHUB_CLIENT_ID in your environment.',
    );
  }

  let response: Response;

  try {
    response = await fetch(GITHUB_DEVICE_CODE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        client_id: GITHUB_CLIENT_ID,
        scope: GITHUB_OAUTH_SCOPES.join(' '),
      }),
    });
  } catch {
    throw new NetworkError('Unable to reach GitHub. Check your connection.');
  }

  const data = await response.json();

  if (!response.ok) {
    const parsedError = errorResponseSchema.safeParse(data);
    throw new AuthenticationError(
      parsedError.success
        ? (parsedError.data.error_description ?? parsedError.data.error)
        : 'Failed to start GitHub device flow.',
    );
  }

  const parsed = deviceCodeSchema.safeParse(data);

  if (!parsed.success) {
    throw new AuthenticationError('Invalid device code response from GitHub.');
  }

  return {
    deviceCode: parsed.data.device_code,
    userCode: parsed.data.user_code,
    verificationUri: parsed.data.verification_uri,
    interval: parsed.data.interval,
  };
}

export async function pollForToken(
  deviceCode: string,
  interval: number,
  onStatusChange?: (status: string) => void,
): Promise<string> {
  if (!GITHUB_CLIENT_ID) {
    throw new AuthenticationError('GitHub Client ID is not configured.');
  }

  const pollInterval = Math.max(interval, DEVICE_CODE_POLL_INTERVAL_MS / 1000);

  for (let attempt = 0; attempt < DEVICE_CODE_MAX_POLLS; attempt++) {
    await new Promise((resolve) => setTimeout(resolve, pollInterval * 1000));

    let response: Response;

    try {
      response = await fetch(GITHUB_ACCESS_TOKEN_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          client_id: GITHUB_CLIENT_ID,
          device_code: deviceCode,
          grant_type: 'urn:ietf:params:oauth:grant-type:device_code',
        }),
      });
    } catch {
      throw new NetworkError('Unable to reach GitHub. Check your connection.');
    }

    const data = await response.json();

    if (response.ok) {
      const parsed = tokenResponseSchema.safeParse(data);

      if (!parsed.success) {
        throw new AuthenticationError('Invalid token response from GitHub.');
      }

      return parsed.data.access_token;
    }

    const parsedError = errorResponseSchema.safeParse(data);

    if (parsedError.success) {
      const error = parsedError.data.error;

      if (error === 'authorization_pending') {
        onStatusChange?.('Waiting for authorization...');
        continue;
      }

      if (error === 'slow_down') {
        onStatusChange?.('Slowing down polling...');
        continue;
      }

      if (error === 'expired_token') {
        throw new AuthenticationError('Device code expired. Please try again.');
      }

      if (error === 'access_denied') {
        throw new AuthenticationError('Authorization denied.');
      }
    }

    throw new AuthenticationError('Failed to obtain GitHub access token.');
  }

  throw new AuthenticationError('Timed out waiting for authorization.');
}

export async function fetchGitHubUser(token: string): Promise<User> {
  let response: Response;

  try {
    response = await fetch(GITHUB_USER_URL, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
      },
    });
  } catch {
    throw new NetworkError('Unable to reach GitHub. Check your connection.');
  }

  const data = await response.json();

  if (!response.ok) {
    throw new AuthenticationError('Failed to fetch GitHub user profile.');
  }

  const parsed = githubUserSchema.safeParse(data);

  if (!parsed.success) {
    throw new AuthenticationError('Invalid user profile response from GitHub.');
  }

  return {
    id: String(parsed.data.id),
    username: parsed.data.login,
    avatar: parsed.data.avatar_url,
  };
}

export async function saveAuth(user: User, token: string): Promise<void> {
  const auth: StoredAuth = { user, token };
  await setStorageItem(STORAGE_KEYS.authentication, auth);
}

export async function restoreAuth(): Promise<StoredAuth | null> {
  const auth = await getStorageItem<StoredAuth>(STORAGE_KEYS.authentication);

  if (!auth) {
    return null;
  }

  return auth;
}

export async function clearAuth(): Promise<void> {
  await removeStorageItem(STORAGE_KEYS.authentication);
}
