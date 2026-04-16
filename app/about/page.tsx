import Image from 'next/image';

export default function About() {
  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="mb-16">
        <p className="text-gold-500 font-semibold tracking-[0.2em] text-sm uppercase mb-4">
          About Us
        </p>
        <h1 className="font-serif text-5xl md:text-6xl mb-8">
          Vision, Mission & Growth
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
        <div className="relative h-[600px] w-full border border-white/10">
          <Image
            src="https://picsum.photos/seed/vision/800/1000"
            alt="Our Vision"
            fill
            className="object-cover opacity-80"
            referrerPolicy="no-referrer"
          />
        </div>
        <div>
          <h2 className="font-serif text-3xl mb-6 text-gold-500">Our Vision</h2>
          <p className="text-white/80 text-lg leading-relaxed mb-12">
            To be the leading multi-disciplinary conglomerate that seamlessly integrates design, construction, and digital innovation, setting new benchmarks for quality and precision globally.
          </p>

          <h2 className="font-serif text-3xl mb-6 text-gold-500">Our Mission</h2>
          <p className="text-white/80 text-lg leading-relaxed">
            To deliver exceptional value through our specialized divisions, ensuring speed and accuracy in every project. We strive to create sustainable, aesthetically pleasing, and technologically advanced solutions that empower our clients and communities.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 pt-24">
        <h2 className="font-serif text-4xl text-center mb-16">3-Phase Growth Strategy</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 border border-white/10 bg-white/5 hover:border-gold-500/50 transition-colors">
            <span className="text-gold-500 font-serif text-5xl opacity-50 mb-6 block">01</span>
            <h3 className="font-serif text-2xl mb-4">Foundation & Integration</h3>
            <p className="text-white/70 leading-relaxed">
              Establishing strong footholds in design and digital spaces through LAXMISTUDIOS and HEYLAXMI, ensuring seamless collaboration between physical and digital realms.
            </p>
          </div>
          <div className="p-8 border border-white/10 bg-white/5 hover:border-gold-500/50 transition-colors">
            <span className="text-gold-500 font-serif text-5xl opacity-50 mb-6 block">02</span>
            <h3 className="font-serif text-2xl mb-4">Expansion & Scale</h3>
            <p className="text-white/70 leading-relaxed">
              Scaling operations globally, taking on larger turnkey construction projects, and expanding our digital product offerings to new markets.
            </p>
          </div>
          <div className="p-8 border border-white/10 bg-white/5 hover:border-gold-500/50 transition-colors">
            <span className="text-gold-500 font-serif text-5xl opacity-50 mb-6 block">03</span>
            <h3 className="font-serif text-2xl mb-4">Future Ventures</h3>
            <p className="text-white/70 leading-relaxed">
              Diversifying into sustainable tech, smart city infrastructure, and advanced AI-driven design solutions under the MY LAXMI GROUP umbrella.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
