import { motion } from 'motion/react';
import { COMPANY_DATA } from '../../constants/companyData';

export default function Process() {
  return (
    <section className="py-24 lg:py-32 bg-brand-secondary" id="process">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-3 mb-6">
            <div className="w-8 h-[2px] bg-brand-accent"></div>
            <span className="text-xs uppercase tracking-[0.3em] font-bold text-brand-accent">Seamless Execution</span>
            <div className="w-8 h-[2px] bg-brand-accent"></div>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-brand-primary mb-8 tracking-tight">
            How It Works
          </h2>
          <p className="text-brand-muted max-w-2xl mx-auto font-medium text-lg">
            Our streamlined process ensures transparency and quality from the first call to the final inspection.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="absolute top-1/2 left-0 w-full h-[2px] bg-brand-accent/20 -translate-y-1/2 hidden lg:block" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {COMPANY_DATA.process.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center group"
              >
                <div className="relative mb-10">
                  {/* Outer circle animation */}
                  <div className="absolute inset-[-10px] bg-white rounded-full scale-0 group-hover:scale-100 transition-transform duration-500 shadow-xl" />
                  
                  <div className="w-20 h-20 bg-brand-dark text-white rounded-full flex items-center justify-center text-2xl font-black relative z-10 group-hover:bg-brand-accent transition-colors duration-500">
                    0{item.step}
                  </div>
                  
                  {/* Step indicator arrow for mobile/tablet */}
                  {index < 3 && (
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 lg:hidden text-brand-accent animate-bounce">
                      ↓
                    </div>
                  )}
                </div>

                <h3 className="text-2xl font-bold text-brand-primary mb-4">{item.title}</h3>
                <p className="text-brand-muted text-sm font-medium leading-relaxed px-4">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
