import Image from 'next/image';

export default function Brands() {
  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="text-center mb-24">
        <p className="text-gold-500 font-semibold tracking-[0.2em] text-sm uppercase mb-4">
          Our Companies
        </p>
        <h1 className="font-serif text-5xl md:text-6xl mb-8">
          The MY LAXMI Umbrella
        </h1>
        <p className="text-white/70 max-w-2xl mx-auto text-lg">
          Discover the specialized divisions that make up our multi-disciplinary group.
        </p>
      </div>

      <div className="space-y-32">
        {/* LAXMISTUDIOS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="w-16 h-16 bg-gold-500/10 flex items-center justify-center mb-8 border border-gold-500/30 rounded-full">
              <span className="text-gold-500 text-2xl">✒️</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl mb-6 tracking-wider">LAXMISTUDIOS</h2>
            <p className="text-gold-500 font-semibold tracking-widest text-sm uppercase mb-6">
              Design & Build Wing
            </p>
            <p className="text-white/80 text-lg leading-relaxed mb-8">
              LAXMISTUDIOS is dedicated to transforming spaces through innovative design and meticulous execution. We specialize in spatial design, hyper-realistic 3D visualization, and professional Vastu consultancy.
            </p>
            <ul className="space-y-4 text-white/70 mb-10">
              <li className="flex items-center gap-3"><span className="text-gold-500">✓</span> Interior & Landscape Design</li>
              <li className="flex items-center gap-3"><span className="text-gold-500">✓</span> 3D Visualization & Drafting</li>
              <li className="flex items-center gap-3"><span className="text-gold-500">✓</span> Vastu Consultancy</li>
              <li className="flex items-center gap-3"><span className="text-gold-500">✓</span> Turnkey Contracting</li>
            </ul>
            <a href="#" className="inline-block border border-gold-500 text-gold-500 px-8 py-3 text-sm font-bold tracking-widest uppercase hover:bg-gold-500 hover:text-ink-900 transition-colors">
              Visit Website
            </a>
          </div>
          <div className="order-1 lg:order-2 relative h-[500px] w-full border border-white/10">
            <Image
              src="https://picsum.photos/seed/laxmistudios/800/1000"
              alt="LAXMISTUDIOS"
              fill
              className="object-cover opacity-80"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* HEYLAXMI */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative h-[500px] w-full border border-white/10">
            <Image
              src="https://picsum.photos/seed/heylaxmi/800/1000"
              alt="HEYLAXMI"
              fill
              className="object-cover opacity-80"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <div className="w-16 h-16 bg-gold-500/10 flex items-center justify-center mb-8 border border-gold-500/30 rounded-full">
              <span className="text-gold-500 text-2xl">💻</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl mb-6 tracking-wider">HEYLAXMI</h2>
            <p className="text-gold-500 font-semibold tracking-widest text-sm uppercase mb-6">
              Digital & Tech Wing
            </p>
            <p className="text-white/80 text-lg leading-relaxed mb-8">
              HEYLAXMI drives digital transformation. We build powerful brand identities, develop cutting-edge tech solutions, and create digital experiences that resonate with modern audiences.
            </p>
            <ul className="space-y-4 text-white/70 mb-10">
              <li className="flex items-center gap-3"><span className="text-gold-500">✓</span> Brand Identity & Strategy</li>
              <li className="flex items-center gap-3"><span className="text-gold-500">✓</span> Web & App Development</li>
              <li className="flex items-center gap-3"><span className="text-gold-500">✓</span> Digital Marketing</li>
              <li className="flex items-center gap-3"><span className="text-gold-500">✓</span> Tech Consultancy</li>
            </ul>
            <a href="#" className="inline-block border border-gold-500 text-gold-500 px-8 py-3 text-sm font-bold tracking-widest uppercase hover:bg-gold-500 hover:text-ink-900 transition-colors">
              Visit Website
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
