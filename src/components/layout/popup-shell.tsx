import { PopupFooter } from '@/components/layout/popup-footer';
import { PopupHeader } from '@/components/layout/popup-header';
import { AuthPage } from '@/pages/auth-page';

export function PopupShell() {
  return (
    <div className="flex h-full flex-col bg-bg text-text-primary">
      <PopupHeader />
      <main className="flex-1 overflow-y-auto px-5 py-5" id="popup-content">
        <AuthPage />
      </main>
      <PopupFooter />
    </div>
  );
}
