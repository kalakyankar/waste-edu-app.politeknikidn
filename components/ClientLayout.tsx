'use client';

import { Navbar } from "./ui/Navbar";

export const ClientLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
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
    </>
  );
};