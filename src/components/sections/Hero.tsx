import { ChevronRight, Star, MousePointer2 } from 'lucide-react';
import { motion } from 'motion/react';
import { COMPANY_DATA } from '../../constants/companyData';

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-center pt-28 pb-20" id="hero">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover object-center scale-105"
          poster="https://images.unsplash.com/photo-1632759145351-1d592919f507?auto=format&fit=crop&q=80&w=2000"
        >
          <source 
            src="https://res.cloudinary.com/dhkyla1rv/video/upload/v1777938717/Luxury_home_roof_cinematic_reveal_202605050149.mp4" 
            type="video/mp4" 
          />
        </video>
        <div className="absolute inset-0 video-overlay z-10" />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[2px] bg-brand-accent" />
              <span className="text-brand-accent uppercase tracking-[0.3em] font-bold text-[10px] md:text-xs">
                {COMPANY_DATA.tagline}
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white leading-[1.05] tracking-tighter mb-6 drop-shadow-md">
              Trusted <br /> 
              Local Roofers <br />
              in London
            </h1>

            <p className="text-white/70 text-base md:text-xl leading-relaxed max-w-md mb-8 font-medium">
              Family-run roofing experts offering reliable and affordable solutions across West London. 
              Outstanding customer service and guaranteed satisfaction.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a 
                href="#services" 
                className="bg-white text-brand-primary px-10 py-4 rounded-full font-bold text-sm flex items-center justify-center transition-all hover:bg-brand-accent hover:text-white group"
              >
                Our Services &rarr;
              </a>
              <a 
                href="#about" 
                className="border border-white/30 text-white px-10 py-4 rounded-full font-bold text-sm flex items-center justify-center transition-all hover:bg-white hover:text-brand-primary backdrop-blur-sm group"
              >
                More About Us &rarr;
              </a>
            </div>

            {/* Trust Badge */}
            <div className="flex items-center gap-6">
              <div className="flex flex-col">
                <div className="flex gap-1 mb-1 text-brand-accent">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                <span className="text-white font-bold text-xs tracking-wider uppercase">Google Reviews: 5.0 Stars</span>
              </div>
              <div className="w-px h-10 bg-white/20 mx-2 hidden sm:block" />
              <span className="text-white/60 text-[10px] uppercase tracking-widest leading-tight hidden sm:block">
                Over 150+ Happy <br /> Clients in West London
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
      >
        <span className="text-[10px] text-white/50 uppercase tracking-[0.3em] font-bold mb-3">Scroll</span>
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1.5 overflow-hidden">
          <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-1.5 h-1.5 bg-brand-accent rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
