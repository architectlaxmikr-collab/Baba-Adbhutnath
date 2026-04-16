import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://picsum.photos/seed/architecture/1920/1080"
            alt="Architecture Background"
            fill
            className="object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink-900/80 via-ink-900/50 to-ink-900"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-20">
          <p className="text-gold-500 font-semibold tracking-[0.2em] text-sm uppercase mb-6">
            Welcome to MY LAXMI GROUP
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-6 leading-tight">
            Design <span className="text-gold-500">•</span> Build <span className="text-gold-500">•</span> Create
          </h1>
          <p className="text-xl md:text-2xl text-white/80 font-light tracking-wide mb-8 max-w-3xl mx-auto">
            Delivering Precision, Quality & Innovation
          </p>
          <p className="text-gold-500 font-bold tracking-[0.3em] uppercase mb-12">
            SPEED & ACCURACY
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              href="/projects"
              className="bg-gold-500 text-ink-900 px-8 py-4 text-sm font-bold tracking-widest uppercase hover:bg-white transition-colors flex items-center gap-2"
            >
              Explore Our Work <span className="text-lg">→</span>
            </Link>
            <Link
              href="/contact"
              className="border border-white/30 text-white px-8 py-4 text-sm font-bold tracking-widest uppercase hover:border-white hover:bg-white/5 transition-all"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Ecosystem Section */}
      <section className="py-32 px-6 bg-ink-900 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <p className="text-gold-500 font-semibold tracking-[0.2em] text-sm uppercase mb-4">
                Our Ecosystem
              </p>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl">
                Specialized Divisions
              </h2>
            </div>
            <p className="text-white/60 max-w-md text-lg leading-relaxed">
              Integrating design, build, and digital expertise to provide a holistic approach to every project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* LAXMISTUDIOS Card */}
            <Link href="/brands" className="group block relative overflow-hidden border border-white/10 hover:border-gold-500/50 transition-colors bg-ink-900/50">
              <div className="absolute inset-0 z-0">
                <Image
                  src="https://picsum.photos/seed/interior/800/600"
                  alt="LAXMISTUDIOS"
                  fill
                  className="object-cover opacity-20 group-hover:opacity-40 transition-opacity duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/80 to-transparent"></div>
              </div>
              <div className="relative z-10 p-12 h-full flex flex-col justify-end min-h-[400px]">
                <div className="w-12 h-12 bg-gold-500/20 flex items-center justify-center mb-8 border border-gold-500/30">
                  <span className="text-gold-500 text-xl">✒️</span>
                </div>
                <p className="text-gold-500 font-semibold tracking-[0.2em] text-xs uppercase mb-3">
                  Design Wing
                </p>
                <h3 className="font-serif text-3xl md:text-4xl mb-4 uppercase tracking-wider">
                  LAXMISTUDIOS
                </h3>
                <p className="text-white/70 leading-relaxed">
                  Spatial design, 3D visualization, and Vastu consultancy for modern living.
                </p>
              </div>
            </Link>

            {/* HEYLAXMI Card */}
            <Link href="/brands" className="group block relative overflow-hidden border border-white/10 hover:border-gold-500/50 transition-colors bg-ink-900/50">
              <div className="absolute inset-0 z-0">
                <Image
                  src="https://picsum.photos/seed/digital/800/600"
                  alt="HEYLAXMI"
                  fill
                  className="object-cover opacity-20 group-hover:opacity-40 transition-opacity duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/80 to-transparent"></div>
              </div>
              <div className="relative z-10 p-12 h-full flex flex-col justify-end min-h-[400px]">
                <div className="w-12 h-12 bg-gold-500/20 flex items-center justify-center mb-8 border border-gold-500/30">
                  <span className="text-gold-500 text-xl">💻</span>
                </div>
                <p className="text-gold-500 font-semibold tracking-[0.2em] text-xs uppercase mb-3">
                  Digital Wing
                </p>
                <h3 className="font-serif text-3xl md:text-4xl mb-4 uppercase tracking-wider">
                  HEYLAXMI
                </h3>
                <p className="text-white/70 leading-relaxed">
                  Brand identity, tech solutions, and digital innovation for the future.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Umbrella Statement */}
      <section className="py-24 px-6 border-t border-white/10 bg-ink-900 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xl md:text-2xl leading-relaxed text-white/80 font-light">
            <strong className="text-white font-semibold">MY LAXMI GROUP</strong> is a multi-disciplinary umbrella brand integrating <strong className="text-white font-semibold">LAXMISTUDIOS</strong>, <strong className="text-white font-semibold">HEYLAXMI</strong>, and future ventures across design, construction, and digital innovation.
          </p>
        </div>
      </section>
    </div>
  );
}
