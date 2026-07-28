import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { AppProvider } from "@/lib/context";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zeufix - Zeugnissgenerator fuer die Grundschule",
  description:
    "Zeugnissgenerator fuer Grundschullehrkraefte - Erstellen Sie individuelle Schulzeugnisse mit Textbausteinen",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <AppProvider>
          <Sidebar />
          <main className="md:pl-64">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-14 md:pt-8">
              {children}
            </div>
          </main>
        </AppProvider>
      </body>
    </html>
  );
}
