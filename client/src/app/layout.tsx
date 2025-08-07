import type { Metadata } from "next";
import "./globals.css";
import { DetailedViewProvider } from '@/lib/context';

export const metadata: Metadata = {
  title: "AI Chatbot",
  description: "An intelligent AI chatbot powered by advanced language models",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <DetailedViewProvider>
          {children}
        </DetailedViewProvider>
      </body>
    </html>
  );
}
