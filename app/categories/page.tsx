import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { wasteCategories } from '@/data/wasteData';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kategori Sampah | Edukasi Sampah',
  description: 'Pelajari berbagai kategori sampah: Organik, Anorganik, dan B3 (Bahan Berbahaya & Beracun)',
};

export default function CategoriesPage() {
  return (
    <div className="animate-fadeIn">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4 text-gray-800 dark:text-white">Kategori Sampah</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Pelajari berbagai jenis sampah dan cara mengelolanya dengan benar
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-6">
        {wasteCategories.map(category => {
          const Icon = category.icon;
          return (
            <Link key={category.id} href={`/categories/${category.id}`}>
              <Card className="h-full text-center">
                <div className={`${category.color} w-20 h-20 rounded-full flex items-center justify-center mb-4 mx-auto`}>
                  <Icon size={40} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-gray-800 dark:text-white">
                  {category.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {category.description}
                </p>
                <div className="mt-auto">
                  <span className="inline-block bg-green-600 hover:bg-green-700 text-white py-2 px-6 rounded-lg transition-colors font-semibold">
                    Lihat Detail
                  </span>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
      
      <Card className="mt-8 bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-200 dark:border-blue-800" animate={false}>
        <div className="flex items-start space-x-4">
          <div className="text-4xl">💡</div>
          <div>
            <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">
              Tips Pemilahan Sampah
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Selalu pisahkan sampah Anda sesuai dengan kategorinya. Ini memudahkan proses daur ulang 
              dan mengurangi pencemaran lingkungan. Gunakan tempat sampah yang berbeda untuk setiap kategori.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}