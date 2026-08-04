import { Rocket } from 'lucide-react';

export function DashboardPage() {
  return (
    <section className="flex flex-col gap-4" aria-label="Dashboard">
      <div className="rounded-lg border border-border bg-surface p-5 shadow-sm">
        <h2 className="text-md font-semibold text-text-primary">
          Welcome to LeetSync
        </h2>
        <p className="mt-1 text-sm leading-normal text-text-secondary">
          Connect your GitHub account and configure a repository to start
          automatically syncing your accepted LeetCode solutions.
        </p>
        <div className="mt-4 flex items-center gap-2 rounded-md bg-bg-tertiary p-3">
          <Rocket size={20} className="text-primary-light" aria-hidden="true" />
          <p className="text-xs text-text-secondary">
            Development in progress — authentication and sync features are
            coming soon.
          </p>
        </div>
      </div>
    </section>
  );
}
