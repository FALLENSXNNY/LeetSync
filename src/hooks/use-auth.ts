import { useCallback, useEffect, useState } from 'react';

import { useAuthStore } from '@/stores/auth-store';
import {
  clearAuth as clearStoredAuth,
  fetchGitHubUser,
  pollForToken,
  restoreAuth,
  saveAuth,
  startDeviceFlow,
} from '@/services/github/auth-service';
import { AuthenticationError } from '@/lib/errors';

export interface DeviceFlowState {
  userCode: string;
  verificationUri: string;
  status: string;
}

export function useAuth() {
  const {
    user,
    token,
    isAuthenticated,
    isLoading,
    setAuth,
    setLoading,
    clearAuth,
  } = useAuthStore();

  const [deviceFlow, setDeviceFlow] = useState<DeviceFlowState | null>(null);
  const [error, setError] = useState<string | null>(null);

  const restoreSession = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const stored = await restoreAuth();

      if (stored) {
        setAuth(stored.user, stored.token);
      }
    } catch {
      setError('Failed to restore your session. Please sign in again.');
    } finally {
      setLoading(false);
    }
  }, [setAuth, setLoading]);

  useEffect(() => {
    void restoreSession();
  }, [restoreSession]);

  const login = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await startDeviceFlow();

      setDeviceFlow({
        userCode: result.userCode,
        verificationUri: result.verificationUri,
        status: 'Waiting for authorization...',
      });

      const accessToken = await pollForToken(
        result.deviceCode,
        result.interval,
        (status) =>
          setDeviceFlow((prev) => (prev ? { ...prev, status } : prev)),
      );

      const user = await fetchGitHubUser(accessToken);

      await saveAuth(user, accessToken);
      setAuth(user, accessToken);
      setDeviceFlow(null);
    } catch (err) {
      if (err instanceof AuthenticationError) {
        setError(err.message);
      } else {
        setError('Unable to sign in. Please try again.');
      }
      setDeviceFlow(null);
    } finally {
      setLoading(false);
    }
  }, [setAuth, setLoading]);

  const logout = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      await clearStoredAuth();
      clearAuth();
    } catch {
      setError('Failed to sign out. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [clearAuth, setLoading]);

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    deviceFlow,
    error,
    login,
    logout,
    clearError: () => setError(null),
  };
}
