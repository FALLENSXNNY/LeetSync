import { ExternalLink, KeyRound } from 'lucide-react';

import { LoginButton } from '@/components/auth/login-button';
import type { DeviceFlowState } from '@/hooks/use-auth';

interface GitHubLoginCardProps {
  onLogin: () => void;
  isLoading?: boolean;
  deviceFlow: DeviceFlowState | null;
  error: string | null;
}

export function GitHubLoginCard({
  onLogin,
  isLoading,
  deviceFlow,
  error,
}: GitHubLoginCardProps) {
  return (
    <div className="rounded-lg border border-border bg-surface p-5 shadow-sm">
      <h2 className="text-md font-semibold text-text-primary">
        Connect GitHub
      </h2>
      <p className="mt-1 text-sm leading-normal text-text-secondary">
        Sign in to automatically sync your accepted LeetCode solutions to your
        GitHub repository.
      </p>

      {deviceFlow ? (
        <div className="mt-4 rounded-md bg-bg-tertiary p-4">
          <div className="flex items-center gap-2">
            <KeyRound
              size={20}
              className="text-primary-light"
              aria-hidden="true"
            />
            <p className="text-sm font-medium text-text-primary">
              Enter this code on GitHub
            </p>
          </div>
          <p className="mt-2 text-center font-mono text-2xl font-bold tracking-widest text-text-primary">
            {deviceFlow.userCode}
          </p>
          <a
            href={deviceFlow.verificationUri}
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex items-center justify-center gap-1 text-sm text-primary-light transition-colors duration-fast ease-standard hover:text-primary"
          >
            <ExternalLink size={16} aria-hidden="true" />
            {deviceFlow.verificationUri}
          </a>
          <p className="mt-3 text-center text-xs text-text-secondary">
            {deviceFlow.status}
          </p>
        </div>
      ) : (
        <div className="mt-4">
          <LoginButton onClick={onLogin} isLoading={isLoading} />
        </div>
      )}

      {error && (
        <p
          className="mt-3 rounded-md border border-error/30 bg-error/10 p-3 text-sm text-error-light"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}
