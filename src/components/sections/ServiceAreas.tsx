import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';
import { COMPANY_DATA } from '../../constants/companyData';

export default function ServiceAreas() {
  return (
    <section className="py-24 lg:py-32 bg-brand-dark text-white relative overflow-hidden" id="areas">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
         <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,white_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20 items-start">
          <div className="w-full lg:w-1/2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-[2px] bg-brand-accent"></div>
              <span className="text-xs uppercase tracking-[0.3em] font-bold text-brand-accent">Wide Coverage</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-10 leading-tight">
              Areas We Cover <br /> Across London
            </h2>
            <p className="text-lg text-gray-400 mb-12 leading-relaxed">
              We proudly serve residential and commercial clients across all major London boroughs. Whether you're in Kensington or Bromley, our expert team is ready to assist.
            </p>
            <div className="flex items-center space-x-6">
              <div className="w-16 h-16 rounded-full bg-brand-accent/10 flex items-center justify-center">
                <MapPin className="text-brand-accent" size={32} />
              </div>
              <div>
                <p className="text-2xl font-bold">20+ Miles</p>
                <p className="text-sm font-bold text-brand-accent uppercase tracking-widest">Radius from Central London</p>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="flex flex-wrap gap-3">
              {COMPANY_DATA.boreoughs.map((area, index) => (
                <motion.div
                  key={area}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="px-6 py-3 rounded-full border border-white/10 hover:border-brand-accent hover:bg-brand-accent hover:text-brand-dark transition-all duration-300 cursor-default text-sm font-bold tracking-wide"
                >
                  {area}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
