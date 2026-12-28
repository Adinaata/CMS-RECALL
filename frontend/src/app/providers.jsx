import { AuthProvider } from '@/features/auth/context/AuthContext';
import { ToastProvider } from '@/components/ui/Toast';

export function AppProviders({ children }) {
  return (
    <ToastProvider>
      <AuthProvider>{children}</AuthProvider>
    </ToastProvider>
  );
}
