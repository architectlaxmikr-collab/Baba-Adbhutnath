import Image from 'next/image';
import { Play } from 'lucide-react';

export default function Insights() {
  const articles = [
    { id: 1, title: "The Future of Sustainable Architecture", date: "Oct 12, 2026", category: "Design", image: "https://picsum.photos/seed/insight1/600/400" },
    { id: 2, title: "Integrating Vastu in Modern Apartments", date: "Sep 28, 2026", category: "Consultancy", image: "https://picsum.photos/seed/insight2/600/400" },
    { id: 3, title: "Digital Transformation in Construction", date: "Sep 15, 2026", category: "Tech", image: "https://picsum.photos/seed/insight3/600/400" },
  ];

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="mb-16">
        <h1 className="font-serif text-5xl md:text-7xl mb-6">Knowledge Hub</h1>
        <p className="text-white/70 text-lg max-w-2xl leading-relaxed">
          Insights, articles, and educational content on interior design, vastu, construction practices, and planning.
        </p>
      </div>

      {/* Video Placeholder */}
      <div className="mb-24">
        <h2 className="font-serif text-2xl mb-8 border-b border-white/10 pb-4">Featured Masterclass</h2>
        <div className="relative aspect-video w-full border border-white/10 group cursor-pointer overflow-hidden">
          <Image
            src="https://picsum.photos/seed/video/1920/1080"
            alt="Video Thumbnail"
            fill
            className="object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 bg-gold-500 rounded-full flex items-center justify-center text-ink-900 group-hover:scale-110 transition-transform duration-300">
              <Play size={32} className="ml-2" />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-ink-900 to-transparent">
            <p className="text-gold-500 text-sm uppercase tracking-widest mb-2">YouTube Series</p>
            <h3 className="font-serif text-3xl">Mastering Space Planning for Small Homes</h3>
          </div>
        </div>
      </div>

      {/* Articles Grid */}
      <div>
        <h2 className="font-serif text-2xl mb-8 border-b border-white/10 pb-4">Latest Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <div key={article.id} className="group cursor-pointer">
              <div className="relative aspect-[3/2] w-full overflow-hidden border border-white/10 mb-6">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex items-center gap-4 mb-3">
                <span className="text-gold-500 text-xs uppercase tracking-widest">{article.category}</span>
                <span className="text-white/40 text-xs">{article.date}</span>
              </div>
              <h3 className="font-serif text-xl group-hover:text-gold-500 transition-colors leading-snug">{article.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
