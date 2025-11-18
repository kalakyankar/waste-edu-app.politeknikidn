import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { wasteCategories } from '@/data/wasteData';
import { ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';

interface CategoryPageProps {
  params: {
    id: string;
  };
}

export default function CategoryDetailPage({ params }: CategoryPageProps) {
  const category = wasteCategories.find(c => c.id === params.id);
  
  if (!category) {
    notFound();
  }
  
  const Icon = category.icon;
  
  return (
    <div className="animate-fadeIn">
      {/* Back Button */}
      <Link href="/categories" className="inline-flex items-center mb-6 text-green-600 dark:text-green-400 hover:underline font-semibold">
        <ArrowLeft size={20} className="mr-2" />
        Kembali ke Daftar Kategori
      </Link>
      
      {/* Header Card */}
      <Card className="mb-6 bg-gradient-to-r from-green-500 to-emerald-600 dark:from-green-700 dark:to-emerald-800 text-white" animate={false}>
        <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
          <div className={`${category.color} w-24 h-24 rounded-full flex items-center justify-center flex-shrink-0 bg-white/20`}>
            <Icon size={48} className="text-white" />
          </div>
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold mb-3">{category.name}</h1>
            <p className="text-xl opacity-90">{category.description}</p>
          </div>
        </div>
      </Card>
      
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Examples Card */}
        <Card>
          <div className="flex items-center mb-4">
            <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-lg mr-3">
              <AlertCircle className="text-blue-600 dark:text-blue-400" size={24} />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              Contoh Sampah
            </h2>
          </div>
          <ul className="space-y-3">
            {category.examples.map((example, index) => (
              <li key={index} className="flex items-start group">
                <div className="bg-green-100 dark:bg-green-900 rounded-full p-1 mr-3 mt-0.5 flex-shrink-0">
                  <CheckCircle className="text-green-600 dark:text-green-400" size={16} />
                </div>
                <span className="text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                  {example}
                </span>
              </li>
            ))}
          </ul>
        </Card>
        
        {/* Management Card */}
        <Card>
          <div className="flex items-center mb-4">
            <div className="bg-green-100 dark:bg-green-900 p-3 rounded-lg mr-3">
              <CheckCircle className="text-green-600 dark:text-green-400" size={24} />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              Cara Mengelola
            </h2>
          </div>
          <ol className="space-y-4">
            {category.management.map((step, index) => (
              <li key={index} className="flex items-start group">
                <div className="bg-green-600 dark:bg-green-700 text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 flex-shrink-0 font-bold text-sm group-hover:scale-110 transition-transform">
                  {index + 1}
                </div>
                <span className="text-gray-700 dark:text-gray-300 pt-1 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </Card>
      </div>
      
      {/* Important Note */}
      <Card className="bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-200 dark:border-yellow-800" animate={false}>
        <div className="flex items-start space-x-4">
          <div className="text-4xl">⚠️</div>
          <div className="flex-1">
            <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">
              Penting untuk Diingat
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-3">
              {category.id === 'organic' && 
                'Sampah organik yang dikelola dengan baik dapat menjadi kompos yang berguna untuk tanaman. Jangan mencampur dengan sampah anorganik agar proses pengomposan berjalan optimal.'}
              {category.id === 'inorganic' && 
                'Bersihkan sampah anorganik sebelum didaur ulang. Sampah yang kotor dapat mengurangi kualitas hasil daur ulang dan bahkan ditolak oleh fasilitas daur ulang.'}
              {category.id === 'hazardous' && 
                'Sampah B3 sangat berbahaya jika tidak dikelola dengan benar. Jangan pernah membuangnya sembarangan karena dapat mencemari tanah dan air, serta membahayakan kesehatan manusia dan hewan.'}
            </p>
          </div>
        </div>
      </Card>
      
      {/* Action Buttons */}
      <div className="mt-8 flex flex-wrap gap-4 justify-center">
        <Link href="/tips">
          <Button variant="primary">
            Lihat Tips Lainnya
          </Button>
        </Link>
        <Link href="/quiz">
          <Button variant="outline">
            Uji Pengetahuan Anda
          </Button>
        </Link>
      </div>
    </div>
  );
}

// Generate static params for all categories (optional, for better performance)
export async function generateStaticParams() {
  return wasteCategories.map((category) => ({
    id: category.id,
  }));
}