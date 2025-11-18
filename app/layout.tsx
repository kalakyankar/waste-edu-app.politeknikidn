import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/ui/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Edukasi Sampah - Belajar Pengelolaan Sampah",
  description: "Aplikasi edukasi untuk belajar mengelola sampah dengan benar",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={inter.className}>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
          <Navbar />
          <main className="container mx-auto px-4 py-8">
            {children}
          </main>
          <footer className="bg-gray-800 dark:bg-gray-950 text-white py-8 mt-16">
            <div className="container mx-auto px-4 text-center">
              <p className="mb-2">© 2025 Aplikasi Edukasi Sampah. Hak cipta dilindungi.</p>
              <p className="text-gray-400">Bersama untuk planet yang lebih bersih 🌍</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}