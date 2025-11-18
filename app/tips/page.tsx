import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { tips } from '@/data/wasteData';
import Link from 'next/link';
import { Lightbulb, ArrowRight } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tips Ramah Lingkungan | Edukasi Sampah',
  description: 'Tips dan trik untuk mengurangi sampah dan hidup lebih ramah lingkungan',
};
export default function TipsPage() {
  return (
    <div className="animate-fadeIn">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="flex justify-center mb-4">
          <div className="bg-yellow-100 dark:bg-yellow-900 p-4 rounded-full">
            <Lightbulb size={48} className="text-yellow-600 dark:text-yellow-400" />
          </div>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 dark:text-white">
          Tips Ramah Lingkungan
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Aksi sederhana untuk masa depan yang berkelanjutan
        </p>
      </div>
      
      {/* Tips Grid */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {tips.map((tip, index) => (
          <Card 
            key={tip.id} 
            className="animate-fadeIn hover:scale-105 transition-transform" 
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start space-x-4">
              <div className="text-5xl flex-shrink-0 bg-green-100 dark:bg-green-900 w-16 h-16 rounded-full flex items-center justify-center">
                {tip.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">
                  {tip.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {tip.description}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
      
      {/* Call to Action */}
      <Card className="bg-gradient-to-r from-green-500 to-emerald-600 text-white" animate={false}>
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Ingat!</h2>
          <p className="text-lg mb-6 max-w-3xl mx-auto">
            Setiap tindakan kecil berarti! Mulailah dengan satu tips hari ini dan secara bertahap 
            terapkan lebih banyak ke dalam rutinitas harian Anda. Bersama-sama, kita bisa membuat perbedaan!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/quiz">
              <Button variant="secondary">
                Uji Pengetahuan Anda
              </Button>
            </Link>
            <Link href="/categories">
              <Button variant="outline" className="bg-white/10 border-white text-white hover:bg-white/20">
                Pelajari Kategori Sampah
              </Button>
            </Link>
          </div>
        </div>
      </Card>
      
      {/* Additional Info */}
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        <Card className="text-center bg-blue-50 dark:bg-blue-900/20" animate={false}>
          <div className="text-4xl mb-3">🌍</div>
          <h3 className="font-bold text-gray-800 dark:text-white mb-2">Dampak Global</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Tindakan lokal Anda berkontribusi pada perubahan global
          </p>
        </Card>
        
        <Card className="text-center bg-green-50 dark:bg-green-900/20" animate={false}>
          <div className="text-4xl mb-3">💪</div>
          <h3 className="font-bold text-gray-800 dark:text-white mb-2">Mulai Sekarang</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Tidak ada waktu yang terlalu dini untuk memulai
          </p>
        </Card>
        
        <Card className="text-center bg-purple-50 dark:bg-purple-900/20" animate={false}>
          <div className="text-4xl mb-3">🤝</div>
          <h3 className="font-bold text-gray-800 dark:text-white mb-2">Ajak Teman</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Bagikan pengetahuan ini dengan orang di sekitar Anda
          </p>
        </Card>
      </div>
    </div>
  );
}