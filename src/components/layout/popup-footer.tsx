import { Github } from 'lucide-react';

export function PopupFooter() {
  return (
    <footer className="flex items-center justify-between border-t border-border bg-bg-secondary px-5 py-3">
      <p className="text-xs text-text-muted">LeetSync v0.1.0</p>
      <a
        href="https://github.com"
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-1 text-xs text-text-secondary transition-colors duration-fast ease-standard hover:text-text-primary"
        aria-label="LeetSync on GitHub"
      >
        <Github size={16} aria-hidden="true" />
        GitHub
      </a>
    </footer>
  );
}
