import { Phone, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { COMPANY_DATA } from '../../constants/companyData';

export default function CTABanner() {
  return (
    <section className="relative py-24 lg:py-32" id="quote">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1541976535033-5c5bb1c5839b?auto=format&fit=crop&q=80&w=2000" 
          alt="Roofing detail" 
          className="w-full h-full object-cover grayscale opacity-10"
        />
        <div className="absolute inset-0 bg-brand-primary" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="bg-brand-accent p-12 lg:p-20 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-12 group">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 p-20 translate-x-1/2 -translate-y-1/2 bg-white/10 rounded-full w-[400px] h-[400px] blur-3xl pointer-events-none" />
          
          <div className="max-w-2xl text-brand-dark text-center lg:text-left">
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-black mb-8 leading-[1.1] tracking-tight">
              Ready For A <br /> New Roof?
            </h2>
            <p className="text-xl font-bold uppercase tracking-[0.1em] opacity-80 mb-4">
              Get your free no-obligation quote today
            </p>
            <a 
              href={`tel:${COMPANY_DATA.phone}`}
              className="text-3xl md:text-5xl font-black hover:text-white transition-colors flex items-center justify-center lg:justify-start gap-4"
            >
              <Phone size={40} className="hidden md:block" />
              {COMPANY_DATA.phoneDisplay}
            </a>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 w-full lg:w-auto">
            <button className="bg-brand-dark hover:bg-white hover:text-brand-dark text-white px-10 py-6 rounded-full font-black text-base uppercase tracking-widest transition-all flex items-center justify-center group/btn shadow-xl shadow-brand-dark/20">
              Call Us Now
              <ArrowRight className="ml-3 group-hover/btn:translate-x-2 transition-transform" />
            </button>
            <button className="bg-white/20 hover:bg-white text-brand-dark border-2 border-brand-dark/10 backdrop-blur-md px-10 py-6 rounded-full font-black text-base uppercase tracking-widest transition-all flex items-center justify-center group/btn shadow-xl shadow-brand-dark/10">
              Request Online Quote
              <ArrowRight className="ml-3 group-hover/btn:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
