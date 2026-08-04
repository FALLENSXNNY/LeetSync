import { Braces } from 'lucide-react';

export function PopupHeader() {
  return (
    <header className="flex items-center gap-3 border-b border-border bg-bg-secondary px-5 py-4">
      <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary">
        <Braces size={20} className="text-text-primary" aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <h1 className="text-md font-semibold leading-tight text-text-primary">
          LeetSync
        </h1>
        <p className="text-xs leading-normal text-text-secondary">
          Automatically sync your LeetCode solutions
        </p>
      </div>
    </header>
  );
}
