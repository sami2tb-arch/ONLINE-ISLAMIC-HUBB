import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from './Button';
import { useLanguage } from '../contexts/LanguageContext';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { content } = useLanguage();

  const navLinks = [
    { name: content.localized.nav.home, path: '/' },
    { name: content.localized.nav.about, path: '/about' },
    { name: content.localized.nav.courses, path: '/courses' },
    { name: content.localized.nav.admissions, path: '/admissions' },
    { name: content.localized.nav.portal, path: '/portal' },
    { name: content.localized.nav.contact, path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center h-24 justify-between flex-row">
          
          {/* Logo Section */}
          <Link to="/" className="flex items-center space-x-3 group">
            <img 
              src="/logo.png" 
              alt="Islamic HUBB Logo" 
              className="w-16 h-16 object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-300"
            />
            <div className="flex flex-col">
              <span className="font-serif font-bold text-2xl text-emerald-900 leading-none">
                ISLAMIC HUBB
              </span>
              <span className="text-xs uppercase tracking-widest text-amber-600 font-bold mt-1">
                Online Institute
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-medium transition-colors text-sm ${
                  isActive(link.path)
                    ? 'text-emerald-700 font-bold'
                    : 'text-gray-600 hover:text-emerald-700'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            <div className="flex items-center space-x-3">
              <Link to="/contact">
                  <Button size="sm" variant="primary">
                    {content.localized.nav.enroll}
                  </Button>
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-600 hover:text-emerald-700 focus:outline-none p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg h-screen overflow-y-auto pb-24">
          <div className="flex flex-col px-4 py-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-medium py-3 border-b border-gray-50 text-lg text-center ${
                  isActive(link.path) ? 'text-emerald-700 bg-emerald-50/50' : 'text-gray-700'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setIsOpen(false)} className="mt-4">
                <Button className="w-full justify-center py-4">
                  {content.localized.nav.enroll}
                </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};