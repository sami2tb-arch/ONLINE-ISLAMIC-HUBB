import React from 'react';
import { TEAM } from '../constants';
import { Target, Eye, BookHeart } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const About: React.FC = () => {
  const { content } = useLanguage();

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        
        {/* Introduction */}
        <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12 mb-12">
          <h1 className="text-4xl font-serif font-bold text-emerald-900 mb-6 text-center">
            {content.localized.aboutPage.title}
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            <strong className="text-emerald-700">ISLAMIC HUBB</strong> {content.localized.aboutPage.intro1.replace('ISLAMIC HUBB', '')}
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            {content.localized.aboutPage.intro2}
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-emerald-700 text-white rounded-xl p-8 relative overflow-hidden">
            <Eye className="w-24 h-24 absolute -bottom-4 text-emerald-600 opacity-50 -right-4" />
            <h2 className="text-2xl font-serif font-bold mb-4 flex items-center">
              <Eye className="w-6 h-6 text-amber-400 mr-2" /> 
              {content.localized.aboutPage.visionTitle}
            </h2>
            <p className="leading-relaxed text-emerald-50">
              {content.localized.aboutPage.visionDesc}
            </p>
          </div>

          <div className="bg-white border-t-4 border-amber-500 rounded-xl p-8 shadow-sm">
            <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4 flex items-center">
              <Target className="w-6 h-6 text-amber-500 mr-2" />
              {content.localized.aboutPage.missionTitle}
            </h2>
            <ul className="space-y-3 text-gray-700">
              {content.localized.aboutPage.missionList.map((item, i) => (
                <li key={i} className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2 shrink-0 mr-2"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-center text-gray-900 mb-10">
            {content.localized.aboutPage.valuesTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {content.localized.aboutPage.values.map((val, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 mb-4">
                  <BookHeart className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{val.title}</h3>
                <p className="text-sm text-gray-600">{val.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Leadership */}
        <div className="text-center">
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-10">
            {content.localized.aboutPage.teamTitle}
          </h2>
          <div className="flex flex-wrap justify-center gap-8">
            {TEAM.map((member, i) => (
              <div key={i} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 max-w-sm w-full">
                <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 overflow-hidden">
                    <img src={`https://ui-avatars.com/api/?name=${member.name}&background=047857&color=fff`} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                <p className="text-amber-600 font-medium mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};