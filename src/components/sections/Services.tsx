import { Hammer, Home, Layers, Shield, Wrench, Droplets, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { COMPANY_DATA } from '../../constants/companyData';

const iconMap: { [key: string]: any } = {
  Hammer,
  Home,
  Layers,
  Shield,
  Wrench,
  Droplets,
};

export default function Services() {
  return (
    <section className="py-24 lg:py-32 bg-brand-secondary" id="services">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-20">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-[2px] bg-brand-accent"></div>
            <span className="text-xs uppercase tracking-[0.3em] font-bold text-brand-accent">Premium Solutions</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-primary mb-8 leading-tight">
                Our Roofing <br /> Specialist Services
              </h2>
              <p className="text-lg text-brand-muted max-w-xl font-medium leading-relaxed">
                From emergency repairs to luxury new roof installations, we provide comprehensive services across London with unmatched craftsmanship.
              </p>
            </div>
            <a href="#contact" className="group flex items-center space-x-4 text-brand-primary font-bold text-sm tracking-widest uppercase mb-4">
              <span>View All Services</span>
              <div className="w-12 h-12 rounded-full border border-brand-primary flex items-center justify-center group-hover:bg-brand-primary group-hover:text-white transition-all">
                <ArrowRight size={20} />
              </div>
            </a>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {COMPANY_DATA.services.map((service, index) => {
            const IconComponent = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="group relative bg-white p-10 lg:p-12 hover:shadow-2xl hover:shadow-brand-dark/5 transition-all duration-500 overflow-hidden"
              >
                {/* Gold Accent Corner */}
                <div className="absolute top-0 right-0 w-0 h-0 border-t-[40px] border-r-[40px] border-t-transparent border-r-white group-hover:border-r-brand-accent transition-colors duration-500" />
                
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-brand-secondary rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brand-primary transition-colors duration-500">
                    <IconComponent className="w-8 h-8 text-brand-accent group-hover:text-white transition-colors duration-500" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-brand-primary mb-6">{service.title}</h3>
                  <p className="text-brand-muted text-base leading-relaxed mb-10 group-hover:text-brand-primary transition-colors">
                    {service.description}
                  </p>
                  
                  <a href="#" className="flex items-center text-xs uppercase font-extrabold tracking-widest text-brand-accent group-hover:text-brand-primary transition-colors">
                    Learn More 
                    <ArrowRight size={14} className="ml-2 group-hover:translate-x-2 transition-transform" />
                  </a>
                </div>

                {/* Bottom Line Accent */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-brand-accent group-hover:w-full transition-all duration-700" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
