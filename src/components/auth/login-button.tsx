import { Github } from 'lucide-react';

interface LoginButtonProps {
  onClick: () => void;
  isLoading?: boolean;
  disabled?: boolean;
}

export function LoginButton({
  onClick,
  isLoading,
  disabled,
}: LoginButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || isLoading}
      className="flex h-[42px] w-full items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-text-primary transition-colors duration-fast ease-standard hover:bg-primary-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-light disabled:cursor-not-allowed disabled:opacity-50"
      aria-label="Sign in with GitHub"
    >
      <Github size={20} aria-hidden="true" />
      {isLoading ? 'Signing in...' : 'Sign in with GitHub'}
    </button>
  );
}
