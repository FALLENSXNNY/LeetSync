import { LogOut } from 'lucide-react';

import { GitHubLoginCard } from '@/components/auth/github-login-card';
import { DashboardPage } from '@/pages/dashboard-page';
import { useAuth } from '@/hooks/use-auth';

export function AuthPage() {
  const { isAuthenticated, isLoading, deviceFlow, error, login, logout, user } =
    useAuth();

  if (isLoading && !isAuthenticated) {
    return (
      <section className="flex flex-col gap-4" aria-label="Loading">
        <div className="rounded-lg border border-border bg-surface p-5 shadow-sm">
          <div className="h-4 w-32 animate-pulse rounded bg-bg-tertiary" />
          <div className="mt-3 h-3 w-full animate-pulse rounded bg-bg-tertiary" />
          <div className="mt-2 h-3 w-3/4 animate-pulse rounded bg-bg-tertiary" />
        </div>
      </section>
    );
  }

  if (!isAuthenticated) {
    return (
      <section className="flex flex-col gap-4" aria-label="Authentication">
        <GitHubLoginCard
          onLogin={login}
          isLoading={isLoading}
          deviceFlow={deviceFlow}
          error={error}
        />
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-4" aria-label="Dashboard">
      <div className="flex items-center justify-between rounded-lg border border-border bg-surface p-5 shadow-sm">
        <div className="flex items-center gap-3">
          {user?.avatar && (
            <img
              src={user.avatar}
              alt={`${user.username} avatar`}
              className="h-10 w-10 rounded-full border border-border"
            />
          )}
          <div>
            <p className="text-sm font-semibold text-text-primary">
              {user?.username}
            </p>
            <p className="text-xs text-text-secondary">Signed in with GitHub</p>
          </div>
        </div>
        <button
          type="button"
          onClick={logout}
          disabled={isLoading}
          className="flex h-9 items-center gap-1 rounded-md border border-border px-3 text-xs font-medium text-text-secondary transition-colors duration-fast ease-standard hover:border-error/50 hover:text-error-light focus:outline-none focus-visible:ring-2 focus-visible:ring-error/50 disabled:cursor-not-allowed disabled:opacity-50"
          aria-label="Sign out"
        >
          <LogOut size={16} aria-hidden="true" />
          Sign out
        </button>
      </div>
      <DashboardPage />
    </section>
  );
}
