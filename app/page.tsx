import Link from 'next/link';
import { Leaf } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { wasteCategories } from '@/data/wasteData';

export default function HomePage() {
  return (
    <div className="animate-fadeIn">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 dark:from-green-700 dark:to-emerald-800 text-white py-20 px-4 rounded-2xl mb-8">
        <div className="container mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-white/20 p-6 rounded-full animate-bounce">
              <Leaf size={64} />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Selamat Datang di Edukasi Sampah</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Pelajari cara mengelola sampah dengan benar dan berkontribusi untuk planet yang lebih bersih dan hijau
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/categories">
              <Button variant="secondary">
                Jelajahi Kategori
              </Button>
            </Link>
            <Link href="/quiz">
              <Button variant="outline" className="bg-white/10 border-white text-white hover:bg-white/20">
                Ikuti Kuis
              </Button>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Categories Grid */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {wasteCategories.map(category => {
          const Icon = category.icon;
          return (
            <Link key={category.id} href={`/categories/${category.id}`}>
              <Card className="h-full">
                <div className={`${category.color} w-16 h-16 rounded-full flex items-center justify-center mb-4`}>
                  <Icon size={32} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-gray-800 dark:text-white">{category.name}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{category.description}</p>
                <span className="text-green-600 dark:text-green-400 font-semibold hover:underline">
                  Pelajari Lebih Lanjut →
                </span>
              </Card>
            </Link>
          );
        })}
      </div>
      
      {/* Quiz CTA */}
      <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white" animate={false}>
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-4">Uji Pengetahuan Anda!</h2>
            <p className="text-lg mb-4 md:mb-0">Ikuti kuis kami dan pelajari lebih banyak tentang pengelolaan sampah</p>
          </div>
          <Link href="/quiz">
            <Button variant="secondary">
              Mulai Kuis
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}