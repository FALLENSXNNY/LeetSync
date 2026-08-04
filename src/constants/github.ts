import { GITHUB_API_BASE_URL, GITHUB_WEB_BASE_URL } from '@/constants/app';

export const GITHUB_CLIENT_ID = import.meta.env.VITE_GITHUB_CLIENT_ID as
  string | undefined;

export const GITHUB_DEVICE_CODE_URL = `${GITHUB_WEB_BASE_URL}/login/device/code`;
export const GITHUB_ACCESS_TOKEN_URL = `${GITHUB_WEB_BASE_URL}/login/oauth/access_token`;
export const GITHUB_USER_URL = `${GITHUB_API_BASE_URL}/user`;

export const GITHUB_OAUTH_SCOPES = ['repo', 'read:user', 'user:email'];

export const DEVICE_CODE_POLL_INTERVAL_MS = 5000;
export const DEVICE_CODE_MAX_POLLS = 120;
