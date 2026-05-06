import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { COMPANY_DATA } from '../../constants/companyData';

export default function Testimonials() {
  return (
    <section className="py-24 lg:py-32 bg-white relative overflow-hidden" id="testimonials">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[800px] h-[800px] border border-gray-100 rounded-full opacity-50" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[600px] h-[600px] border border-gray-100 rounded-full opacity-50" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-3 mb-6">
            <div className="w-8 h-[2px] bg-brand-accent"></div>
            <span className="text-xs uppercase tracking-[0.3em] font-bold text-brand-accent">Client Feedback</span>
            <div className="w-8 h-[2px] bg-brand-accent"></div>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-brand-primary mb-8 tracking-tight">
            What Our <br /> Customers Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {COMPANY_DATA.testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-brand-secondary p-10 lg:p-12 relative group hover:bg-brand-dark transition-all duration-700 hover:shadow-2xl hover:shadow-brand-dark/20"
            >
              <Quote className="absolute top-8 right-8 text-brand-accent opacity-20 group-hover:opacity-40 transition-all" size={60} />
              
              <div className="flex text-brand-accent mb-8">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>

              <p className="text-lg font-medium text-brand-primary group-hover:text-white leading-relaxed mb-10 transition-colors">
                "{item.text}"
              </p>

              <div>
                <p className="text-xl font-bold text-brand-primary group-hover:text-brand-accent transition-colors">{item.name}</p>
                <p className="text-sm font-bold text-brand-muted uppercase tracking-widest">{item.location}</p>
              </div>

              {/* Border decoration */}
              <div className="absolute top-0 left-0 w-2 h-full bg-brand-accent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>

        {/* Google Reviews Logo Embed Simulation */}
        <div className="mt-20 flex flex-col items-center">
          <div className="bg-brand-secondary px-8 py-4 rounded-full flex items-center space-x-4 border border-gray-100 shadow-sm transition-all hover:shadow-md cursor-pointer">
            <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_Review_Logo.png" alt="Google" className="h-4 opacity-70" />
            <div className="w-[1px] h-4 bg-gray-300" />
            <div className="flex text-brand-accent">
               {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
            </div>
            <p className="text-xs font-bold text-brand-muted uppercase tracking-[0.1em]">4.9 (120+ reviews)</p>
          </div>
        </div>
      </div>
    </section>
  );
}
