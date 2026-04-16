import { MapPin, Phone, Mail, Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="text-center mb-20">
        <h1 className="font-serif text-5xl md:text-7xl mb-6">Get in Touch</h1>
        <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
          Whether you&apos;re looking to start a new project or inquire about our services, our team is ready to assist you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Info */}
        <div>
          <h2 className="font-serif text-3xl mb-12 text-gold-500">Contact Information</h2>
          
          <div className="space-y-10">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center shrink-0 text-gold-500">
                <MapPin size={20} />
              </div>
              <div>
                <h3 className="text-sm uppercase tracking-widest text-white/50 mb-2">Headquarters</h3>
                <p className="text-lg leading-relaxed">123 Corporate Avenue, Business District<br/>City, State 12345, Country</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center shrink-0 text-gold-500">
                <Phone size={20} />
              </div>
              <div>
                <h3 className="text-sm uppercase tracking-widest text-white/50 mb-2">Phone & WhatsApp</h3>
                <p className="text-lg mb-1">+1 (555) 123-4567</p>
                <p className="text-lg">+1 (555) 987-6543</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center shrink-0 text-gold-500">
                <Mail size={20} />
              </div>
              <div>
                <h3 className="text-sm uppercase tracking-widest text-white/50 mb-2">Email</h3>
                <p className="text-lg mb-1">info@mylaxmigroup.com</p>
                <p className="text-lg">projects@mylaxmigroup.com</p>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <h3 className="font-serif text-2xl mb-6 text-gold-500">Connect With Us</h3>
            <div className="flex items-center gap-4">
              <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white/5 border border-white/10 p-8 md:p-12">
          <h2 className="font-serif text-3xl mb-8">Send us a Message</h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">First Name</label>
                <input type="text" className="w-full bg-ink-900 border border-white/20 px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors" placeholder="John" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">Last Name</label>
                <input type="text" className="w-full bg-ink-900 border border-white/20 px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors" placeholder="Doe" />
              </div>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">Email Address</label>
              <input type="email" className="w-full bg-ink-900 border border-white/20 px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors" placeholder="john@example.com" />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">Service of Interest</label>
              <select className="w-full bg-ink-900 border border-white/20 px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors appearance-none">
                <option>Interior Design</option>
                <option>Architecture / Build</option>
                <option>Vastu Consultancy</option>
                <option>Digital / Branding</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">Message</label>
              <textarea rows={5} className="w-full bg-ink-900 border border-white/20 px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors resize-none" placeholder="Tell us about your project..."></textarea>
            </div>
            <button type="button" className="w-full bg-gold-500 text-ink-900 font-bold tracking-widest uppercase py-4 hover:bg-white transition-colors">
              Submit Inquiry
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
