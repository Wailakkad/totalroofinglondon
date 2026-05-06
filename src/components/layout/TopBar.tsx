import { Facebook, Instagram, Phone, Mail, MapPin, Twitter } from 'lucide-react';
import { COMPANY_DATA } from '../../constants/companyData';

export default function TopBar() {
  return (
    <div className="bg-brand-dark text-white h-9 px-6 md:px-12 hidden md:block fixed top-0 left-0 w-full z-[60]" id="top-bar">
      <div className="max-w-7xl mx-auto flex justify-between items-center text-[10px] uppercase tracking-[0.2em] font-semibold">
        <div className="flex gap-6">
          <div className="flex items-center gap-1.5">
            <MapPin size={12} className="text-brand-accent" />
            <span>{COMPANY_DATA.address}</span>
          </div>
          <div className="flex items-center gap-1.5 border-l border-white/10 pl-6">
            <Phone size={12} className="text-brand-accent" />
            <a href={`tel:${COMPANY_DATA.phone}`} className="hover:text-brand-accent transition-colors">
              {COMPANY_DATA.phoneDisplay}
            </a>
          </div>
          <div className="flex items-center gap-1.5 border-l border-white/10 pl-6">
            <Mail size={12} className="text-brand-accent" />
            <a href={`mailto:${COMPANY_DATA.email}`} className="hover:text-brand-accent transition-colors">
              {COMPANY_DATA.email}
            </a>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <a href={COMPANY_DATA.socials.facebook} className="hover:text-brand-accent transition-colors">FB</a>
          <a href={COMPANY_DATA.socials.whatsapp} className="hover:text-brand-accent transition-colors">WA</a>
          <a href={COMPANY_DATA.socials.instagram} className="hover:text-brand-accent transition-colors">IG</a>
          <a href={COMPANY_DATA.socials.twitter} className="hover:text-brand-accent transition-colors">X</a>
        </div>
      </div>
    </div>
  );
}
