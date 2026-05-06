import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, X } from 'lucide-react';

const IMAGES = [
  { src: "/project (1).jpeg", alt: "Completed slate roof installation on residential property" },
  { src: "/project (2).jpeg", alt: "Professional flat roof repair project in London" },
  { src: "/project (3).jpeg", alt: "New tile roofing system installed on family home" },
  { src: "/project (4).jpeg", alt: "EPDM rubber roofing on garage extension" },
  { src: "/project (5).jpeg", alt: "Fascias and soffits replacement project" },
  { src: "/project (6).jpeg", alt: "Complete guttering and drainage installation" },
];

export default function Gallery() {
  const [selectedImg, setSelectedImg] = useState<{ src: string; alt: string } | null>(null);

  return (
    <section className="py-24 lg:py-32 bg-white" id="gallery">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-[2px] bg-brand-accent"></div>
              <span className="text-xs uppercase tracking-[0.3em] font-bold text-brand-accent">Our Portfolio</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-brand-primary tracking-tight">
              Recent Projects
            </h2>
          </div>
          <button className="text-sm uppercase tracking-[0.2em] font-black text-brand-primary border-b-2 border-brand-accent pb-2 hover:border-brand-primary transition-colors">
            View All Work
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {IMAGES.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group aspect-[4/3] overflow-hidden cursor-pointer"
              onClick={() => setSelectedImg(img)}
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-brand-dark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="w-14 h-14 bg-brand-accent rounded-full flex items-center justify-center transform scale-50 group-hover:scale-100 transition-transform duration-500">
                  <Plus className="text-brand-dark" size={28} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-brand-dark/95 backdrop-blur-xl flex items-center justify-center p-6"
            onClick={() => setSelectedImg(null)}
          >
            <button 
              className="absolute top-10 right-10 text-white hover:text-brand-accent transition-colors"
              onClick={() => setSelectedImg(null)}
            >
              <X size={40} />
            </button>
            <motion.img 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={selectedImg.src} 
              alt={selectedImg.alt}
              className="max-w-full max-h-[80vh] shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
