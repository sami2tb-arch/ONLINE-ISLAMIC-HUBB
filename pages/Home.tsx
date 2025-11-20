import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { CourseCard } from '../components/CourseCard';
import { ShieldCheck, Globe, MonitorPlay, UserCheck, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { CourseType } from '../types';

export const Home: React.FC = () => {
  const { content } = useLanguage();
  const featuredCourses = content.courses.slice(0, 3);
  const icons = [UserCheck, MonitorPlay, ShieldCheck, Globe];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-emerald-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
        <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block mb-6 px-6 py-2 bg-emerald-800 rounded-full text-emerald-200 text-base font-medium tracking-wide shadow-lg">
              {content.localized.hero.badge}
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-8 leading-tight">
              {content.localized.hero.title} <br/>
              <span className="text-amber-400">{content.localized.hero.titleHighlight}</span>
            </h1>
            <p className="text-xl md:text-2xl text-emerald-50 mb-10 leading-relaxed max-w-3xl mx-auto">
              {content.localized.hero.description}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/courses">
                <Button size="lg" className="w-full sm:w-auto shadow-xl shadow-emerald-900/20">
                  {content.localized.hero.ctaPrimary}
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-emerald-400 text-emerald-100 hover:bg-emerald-800 hover:text-white">
                  {content.localized.hero.ctaSecondary}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features / Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
              {content.localized.whyChooseUs.title}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              {content.localized.whyChooseUs.subtitle}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {content.localized.whyChooseUs.features.map((feature, idx) => {
              const Icon = icons[idx % icons.length];
              return (
                <div key={idx} className="p-8 bg-emerald-50/50 rounded-2xl text-center hover:-translate-y-2 transition-transform duration-300 border border-emerald-100">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm text-emerald-600 ring-4 ring-emerald-50">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {feature.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div className="text-left w-full">
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-3">
                {content.localized.coursesPage.longTerm}
              </h2>
              <p className="text-gray-600 text-lg">
                {content.localized.coursesPage.subtitle}
              </p>
            </div>
            <Link to="/courses" className="hidden md:flex items-center text-emerald-700 font-bold hover:text-emerald-800 whitespace-nowrap">
              View All <span className="mx-2 text-xl">&rarr;</span>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
             <Link to="/courses">
                <Button variant="outline" className="w-full">
                   View All Courses
                </Button>
             </Link>
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-24 bg-amber-500 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-white tracking-tight leading-tight">
                    {content.localized.ctaSection.title}
                </h2>
                <p className="text-xl md:text-2xl font-medium mb-12 max-w-2xl mx-auto text-amber-50/90 leading-relaxed">
                    {content.localized.ctaSection.desc}
                </p>
                
                <Link to="/contact" className="inline-block">
                    <button className="group relative inline-flex items-center justify-center px-10 py-5 text-xl font-bold text-amber-600 transition-all duration-200 bg-white font-sans rounded-full focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-amber-600/30 hover:bg-amber-50 hover:shadow-2xl hover:-translate-y-1">
                        <span>{content.localized.ctaSection.button}</span>
                        <ArrowRight className="w-6 h-6 ml-3 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                </Link>
            </div>
        </div>
      </section>
    </div>
  );
};