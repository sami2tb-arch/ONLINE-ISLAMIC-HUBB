import React from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_INFO } from '../constants';
import { Mail, Phone, Globe, Heart } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const Footer: React.FC = () => {
  const { content } = useLanguage();

  return (
    <footer className="bg-emerald-900 text-emerald-50 pt-16">
      <div className="container mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8 text-left">
          
          {/* About */}
          <div>
            <Link to="/" className="flex items-center mb-6 group">
               <img src="/logo.png" alt="Islamic HUBB" className="w-14 h-14 object-contain bg-white rounded-full p-1" />
               <span className="font-serif font-bold text-2xl text-white ml-3">
                 Islamic HUBB
               </span>
            </Link>
            <p className="text-emerald-100 leading-relaxed text-sm opacity-80">
              {content.localized.footer.desc}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">{content.localized.footer.quickLinks}</h4>
            <ul className="space-y-3 text-base">
              <li><Link to="/" className="hover:text-amber-400 transition-colors flex items-center text-emerald-100/80">{content.localized.nav.home}</Link></li>
              <li><Link to="/about" className="hover:text-amber-400 transition-colors flex items-center text-emerald-100/80">{content.localized.nav.about}</Link></li>
              <li><Link to="/courses" className="hover:text-amber-400 transition-colors flex items-center text-emerald-100/80">{content.localized.nav.courses}</Link></li>
              <li><Link to="/admissions" className="hover:text-amber-400 transition-colors flex items-center text-emerald-100/80">{content.localized.nav.admissions}</Link></li>
              <li><Link to="/contact" className="hover:text-amber-400 transition-colors flex items-center text-emerald-100/80">{content.localized.nav.contact}</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">{content.localized.footer.contactUs}</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Phone className="w-5 h-5 text-amber-400 shrink-0 mt-1 mr-4" />
                <div className="flex flex-col font-sans text-emerald-50">
                    <span className="text-lg">{CONTACT_INFO.phone1}</span>
                    <span className="text-lg">{CONTACT_INFO.phone2}</span>
                </div>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-amber-400 shrink-0 mr-4" />
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white text-emerald-50 text-lg">{CONTACT_INFO.email}</a>
              </li>
              <li className="flex items-center">
                <Globe className="w-5 h-5 text-amber-400 shrink-0 mr-4" />
                <span className="text-emerald-50 text-lg">{CONTACT_INFO.website}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Enhanced Copyright Section */}
      <div className="bg-emerald-950 py-6 border-t border-emerald-900/50">
        <div className="container mx-auto px-4 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-emerald-200/70 text-sm">
            <p>&copy; {new Date().getFullYear()} Islamic HUBB. {content.localized.footer.rights}</p>
            <p className="flex items-center">
              {content.localized.footer.madeWith} <Heart className="w-4 h-4 mx-1.5 text-red-500 animate-pulse" /> 
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};