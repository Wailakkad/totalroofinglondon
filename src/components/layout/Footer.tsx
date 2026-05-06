import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, ChevronRight } from 'lucide-react';
import { COMPANY_DATA } from '../../constants/companyData';

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10" id="main-footer">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        {/* Company Info */}
        <div className="space-y-6">
          <div className="flex items-center">
            <img 
              src="/logo.png" 
              alt="Total Roofing London LTD Logo" 
              className="h-12 w-auto brightness-0 invert"
            />
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            West London's premier roofing specialists. Providing high-end residential and commercial roofing solutions since 2009.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-accent hover:border-brand-accent transition-all group">
              <Facebook size={18} className="group-hover:text-brand-dark" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-accent hover:border-brand-accent transition-all group">
              <Instagram size={18} className="group-hover:text-brand-dark" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-accent hover:border-brand-accent transition-all group">
              <Twitter size={18} className="group-hover:text-brand-dark" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-bold mb-6 flex items-center">
            Quick Links <span className="ml-2 w-10 h-[2px] bg-brand-accent"></span>
          </h4>
          <ul className="space-y-4">
            {['Home', 'About Us', 'Services', 'Gallery', 'Serviced Areas', 'Contact Us'].map((link) => (
              <li key={link}>
                <a href="#" className="text-gray-400 text-sm hover:text-brand-accent flex items-center transition-colors group">
                  <ChevronRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0" />
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-lg font-bold mb-6 flex items-center">
            Our Services <span className="ml-2 w-10 h-[2px] bg-brand-accent"></span>
          </h4>
          <ul className="space-y-4">
            {COMPANY_DATA.services.map((service) => (
              <li key={service.id}>
                <a href="#" className="text-gray-400 text-sm hover:text-brand-accent flex items-center transition-colors group">
                  <ChevronRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0" />
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-bold mb-6 flex items-center">
            Contact Us <span className="ml-2 w-10 h-[2px] bg-brand-accent"></span>
          </h4>
          <ul className="space-y-6">
            <li className="flex items-start space-x-4">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                <MapPin size={20} className="text-brand-accent" />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Our Office</p>
                <p className="text-sm text-gray-300">{COMPANY_DATA.address}</p>
              </div>
            </li>
            <li className="flex items-start space-x-4">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                <Phone size={20} className="text-brand-accent" />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Call Us</p>
                <p className="text-sm text-gray-300 font-bold">{COMPANY_DATA.phoneDisplay}</p>
              </div>
            </li>
            <li className="flex items-start space-x-4">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                <Mail size={20} className="text-brand-accent" />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Email Us</p>
                <p className="text-sm text-gray-300">{COMPANY_DATA.email}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-white/5">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-gray-500 font-medium">
          <p>© {new Date().getFullYear()} {COMPANY_DATA.name}. All Rights Reserved.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-brand-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-accent transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-accent transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
