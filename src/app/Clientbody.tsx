'use client';

import { ThemeProvider } from '@/components/theme-provider';

export default function ClientBody({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider
      attribute='class'
      defaultTheme='system'
      enableSystem
      disableTransitionOnChange
      storageKey='app-theme'
    >
      {children}
    </ThemeProvider>
  );
}
