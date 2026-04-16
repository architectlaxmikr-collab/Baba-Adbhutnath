export default function Services() {
  const serviceCategories = [
    {
      title: "Design",
      id: "01",
      services: [
        { name: "Interior Design", desc: "Bespoke interior solutions that blend aesthetics with functionality." },
        { name: "Landscape Design", desc: "Creating harmonious outdoor spaces that connect with nature." },
        { name: "Space Planning", desc: "Optimizing spatial layouts for maximum efficiency and flow." },
        { name: "2D/3D Visualization", desc: "Hyper-realistic renders and detailed drafting to visualize concepts." }
      ]
    },
    {
      title: "Build",
      id: "02",
      services: [
        { name: "Interior Works", desc: "Precision execution of interior designs with premium finishes." },
        { name: "Civil Works", desc: "Robust structural and civil construction services." },
        { name: "Renovation", desc: "Transforming existing spaces with modern upgrades." },
        { name: "Turnkey Contracting", desc: "End-to-end project management from concept to handover." }
      ]
    },
    {
      title: "Consultancy",
      id: "03",
      services: [
        { name: "Vastu Consultancy", desc: "Aligning spaces with traditional principles for harmony and prosperity." },
        { name: "Professional Advisory", desc: "Expert guidance on architectural and design feasibility." }
      ]
    },
    {
      title: "Blog & Media",
      id: "04",
      services: [
        { name: "YouTube Content", desc: "Engaging video content covering design, build, and industry trends." },
        { name: "Design Insights", desc: "In-depth articles and knowledge sharing on interior and landscape design." },
        { name: "Industry Updates", desc: "Latest news, updates, and future tech integration in our fields." }
      ]
    }
  ];

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="mb-24 text-center md:text-left">
        <h1 className="font-serif text-5xl md:text-7xl mb-6">Our Services</h1>
        <p className="text-white/70 text-lg md:text-xl max-w-3xl leading-relaxed">
          A comprehensive suite of services spanning design, execution, consultancy, and digital branding, delivered with speed and accuracy.
        </p>
      </div>

      <div className="space-y-32">
        {serviceCategories.map((category) => (
          <div key={category.id} className="grid grid-cols-1 lg:grid-cols-12 gap-12 border-t border-white/10 pt-16">
            <div className="lg:col-span-3">
              <span className="text-gold-500 font-serif text-2xl opacity-50 mb-4 block">{category.id}</span>
              <h2 className="font-serif text-3xl text-gold-500">{category.title}</h2>
            </div>
            <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-8">
              {category.services.map((service, idx) => (
                <div key={idx} className="p-8 bg-white/5 border border-white/10 hover:border-gold-500/50 transition-colors">
                  <h3 className="font-serif text-2xl mb-4">{service.name}</h3>
                  <p className="text-white/60 leading-relaxed">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
