import { ThemeProvider } from '@/providers/theme-provider';
import { platformFonts } from '@/mockData/platform';
import '@/app/styles/globals.css';
import { type ReactNode } from 'react';
export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="uk" data-theme="dark" className={`${platformFonts} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-body">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
