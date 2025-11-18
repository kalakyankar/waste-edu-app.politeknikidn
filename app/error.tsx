'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { AlertTriangle } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center animate-fadeIn max-w-md">
        <AlertTriangle size={64} className="text-red-600 mx-auto mb-4" />
        <h2 className="text-3xl font-bold mb-4 text-gray-800 dark:text-white">
          Terjadi Kesalahan
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Maaf, ada yang tidak beres. Silakan coba lagi.
        </p>
        <Button onClick={() => reset()}>
          Coba Lagi
        </Button>
      </div>
    </div>
  );
}