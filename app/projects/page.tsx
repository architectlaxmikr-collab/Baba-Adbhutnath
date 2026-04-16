import Image from 'next/image';

export default function Projects() {
  const projects = [
    { id: 1, title: "Modern Villa Interior", category: "Design", image: "https://picsum.photos/seed/proj1/800/800" },
    { id: 2, title: "Corporate HQ Build", category: "Build", image: "https://picsum.photos/seed/proj2/800/800" },
    { id: 3, title: "Luxury Apartment Vastu", category: "Consultancy", image: "https://picsum.photos/seed/proj3/800/800" },
    { id: 4, title: "Tech Startup Branding", category: "Digital", image: "https://picsum.photos/seed/proj4/800/800" },
    { id: 5, title: "Boutique Hotel Landscape", category: "Design", image: "https://picsum.photos/seed/proj5/800/800" },
    { id: 6, title: "Retail Store Renovation", category: "Build", image: "https://picsum.photos/seed/proj6/800/800" },
  ];

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div>
          <h1 className="font-serif text-5xl md:text-7xl mb-6">Projects</h1>
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed">
            A curated selection of our finest work, showcasing our commitment to excellence across all disciplines.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          {['All', 'Design', 'Build', 'Consultancy', 'Digital'].map((filter) => (
            <button key={filter} className={`px-6 py-2 rounded-full border text-sm uppercase tracking-wider transition-colors ${filter === 'All' ? 'border-gold-500 text-gold-500' : 'border-white/20 text-white/60 hover:border-white hover:text-white'}`}>
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div key={project.id} className="group cursor-pointer">
            <div className="relative aspect-square w-full overflow-hidden border border-white/10 mb-6">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-gold-500 text-xs uppercase tracking-widest mb-2">{project.category}</p>
            <h3 className="font-serif text-2xl group-hover:text-gold-500 transition-colors">{project.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
