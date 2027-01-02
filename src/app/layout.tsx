import '@/app/styles/globals.css';

import { type ReactNode } from 'react';

import { platformFonts } from '@/mockData/platform';
import { ThemeProvider } from '@/providers/theme-provider';
type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;
function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="uk" data-theme="dark" className={`${platformFonts} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-body">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
export default RootLayout;
