import { useState, useEffect } from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { COMPANY_DATA } from '../../constants/companyData';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Serviced Areas', href: '#areas' },
    { name: 'Contact Us', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed left-0 w-full z-50 transition-all duration-300 border-b ${
        isScrolled 
          ? 'bg-white shadow-sm border-transparent' 
          : 'bg-white border-gray-100'
      } ${
        isMobileMenuOpen ? 'bg-white' : ''
      } top-0 h-20 flex items-center`}
      id="main-nav"
    >
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center group">
          <img 
            src="/logo.png" 
            alt="Total Roofing London LTD Logo" 
            className="h-12 md:h-14 w-auto"
          />
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8 text-[13px] font-semibold tracking-wide">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-brand-primary transition-colors hover:text-brand-accent"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a
            href="#quote"
            className="hidden sm:flex bg-brand-primary hover:bg-brand-accent text-white px-7 py-3 rounded-full text-xs font-bold items-center gap-2 transition-colors uppercase"
          >
            Get A Quote
            <ChevronRight className="w-3.5 h-3.5" />
          </a>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden text-brand-primary hover:text-brand-accent p-2 rounded-md"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-2xl border-t border-gray-100 lg:hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-lg font-semibold text-brand-primary hover:text-brand-accent transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#quote"
                className="bg-brand-dark text-white px-6 py-4 rounded-xl text-center font-bold text-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Get A Quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
