import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import '../globals.css';
import { Toaster } from '@/components/ui/sonner';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSideBar } from '@/components/AppSideBar';
import { Header } from '@/components/Header';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Finance Management Intern',
  description: 'Create by khuong.hm',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SidebarProvider>
          <AppSideBar />
          <div className="flex-1 m-3">
            <Header />
            <main>{children}</main>
          </div>
        </SidebarProvider>

        <Toaster
          richColors
          position="top-right"
          toastOptions={{ className: 'bg-white text-black shadow-lg' }}
        />
      </body>
    </html>
  );
}
