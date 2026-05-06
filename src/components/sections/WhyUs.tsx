import { CheckCircle2, ShieldCheck, Clock, Users, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function WhyUs() {
  const benefits = [
    { title: "Fully Insured & Certified", icon: ShieldCheck },
    { title: "10 Year Workmanship Guarantee", icon: Zap },
    { title: "Free No-Obligation Site Surveys", icon: CheckCircle2 },
    { title: "Family-run Business Since 2009", icon: Users },
    { title: "24/7 Emergency Repair Service", icon: Clock },
  ];

  return (
    <section className="py-24 lg:py-32 bg-white" id="about">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          {/* Image Side */}
          <div className="w-full lg:w-1/2 relative group">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/5] overflow-hidden"
            >
              <img 
                src="/trust-image.jpeg" 
                alt="Professional Total Roofing London team working on a residential roof" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-brand-dark/10 group-hover:bg-transparent transition-colors duration-500" />
            </motion.div>
            
            {/* Experience Badge */}
            <div className="absolute -bottom-10 -right-5 md:right-10 bg-brand-accent p-8 md:p-12 text-brand-dark shadow-2xl">
              <p className="text-5xl md:text-6xl font-black mb-2">15+</p>
              <p className="text-xs font-bold uppercase tracking-[0.2em]">Years of Excellence</p>
            </div>
          </div>

          {/* Content Side */}
          <div className="w-full lg:w-1/2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-[2px] bg-brand-accent"></div>
              <span className="text-xs uppercase tracking-[0.3em] font-bold text-brand-accent">Excellence Guaranteed</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-primary mb-10 leading-tight">
              Why London Trusts Us <br /> With Their Roof
            </h2>
            
            <p className="text-lg text-brand-muted mb-12 leading-relaxed">
              We understand that your roof is the most critical protection for your home. Our team of master craftsmen combines traditional techniques with modern materials to deliver results that last generations.
            </p>

            <div className="space-y-6 mb-12">
              {benefits.map((benefit, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center space-x-4"
                >
                  <div className="w-6 h-6 rounded-full bg-brand-accent/10 flex items-center justify-center shrink-0">
                    <benefit.icon size={14} className="text-brand-accent" />
                  </div>
                  <span className="text-base font-bold text-brand-primary">{benefit.title}</span>
                </motion.div>
              ))}
            </div>

            <a 
              href="#quote" 
              className="inline-block bg-brand-dark hover:bg-brand-accent text-white px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest transition-all"
            >
              Get Your Free Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
