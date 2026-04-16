import Link from 'next/link';
import { Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-ink-900 border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="relative w-10 h-10 flex items-center justify-center rounded-full border border-white">
                <div className="absolute inset-[2px] rounded-full border border-white"></div>
                <span className="font-serif text-xl font-bold text-white">L</span>
              </div>
              <span className="font-serif text-xl tracking-widest uppercase text-white">
                MY LAXMI GROUP
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-8">
              MY LAXMI GROUP is a multi-disciplinary umbrella brand integrating LAXMISTUDIOS, HEYLAXMI, and future ventures across design, construction, and digital innovation.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-white/60 hover:text-white text-sm transition-colors">About Us</Link></li>
              <li><Link href="/brands" className="text-white/60 hover:text-white text-sm transition-colors">Our Companies</Link></li>
              <li><Link href="/services" className="text-white/60 hover:text-white text-sm transition-colors">Services</Link></li>
              <li><Link href="/projects" className="text-white/60 hover:text-white text-sm transition-colors">Projects</Link></li>
              <li><Link href="/insights" className="text-white/60 hover:text-white text-sm transition-colors">Insights</Link></li>
              <li><Link href="/contact" className="text-white/60 hover:text-white text-sm transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6">Our Companies</h4>
            <ul className="space-y-4">
              <li><Link href="/brands" className="text-white/60 hover:text-white text-sm transition-colors uppercase tracking-wider">LAXMISTUDIOS</Link></li>
              <li><Link href="/brands" className="text-white/60 hover:text-white text-sm transition-colors uppercase tracking-wider">HEYLAXMI</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li className="flex items-start gap-3">
                <span className="text-gold-500 mt-1">📍</span>
                <span>123 Corporate Avenue, Business District, City, Country</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-gold-500">📞</span>
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-gold-500">✉️</span>
                <span>info@mylaxmigroup.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} MY LAXMI GROUP. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-white/40 hover:text-white text-xs transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-white/40 hover:text-white text-xs transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
