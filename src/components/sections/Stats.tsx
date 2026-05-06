import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { COMPANY_DATA } from '../../constants/companyData';

const CountUp = ({ value, duration = 2000 }: { value: number, duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const stepTime = Math.abs(Math.floor(duration / end));
      
      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) clearInterval(timer);
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}</span>;
};

export default function Stats() {
  return (
    <section className="py-20 lg:py-24 bg-white border-t border-gray-100" id="stats">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
          {COMPANY_DATA.stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className={`flex flex-col items-center text-center px-4 ${index !== 3 ? 'lg:border-r lg:border-gray-100' : ''}`}
            >
              <div className="text-4xl md:text-5xl font-extrabold text-brand-primary mb-2 flex items-center">
                <CountUp value={stat.value} />
                <span className="text-brand-accent ml-1">{stat.suffix}</span>
              </div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-gray-400 font-bold">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
