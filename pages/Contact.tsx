import React from 'react';
import { CONTACT_INFO } from '../constants';
import { Phone, Mail } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const Contact: React.FC = () => {
  const { content } = useLanguage();

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-serif font-bold text-emerald-900 mb-12 text-center">
            {content.localized.contactPage.title}
        </h1>

        <div className="max-w-3xl mx-auto">
          
             <div className="bg-white p-8 rounded-xl shadow-sm">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    {content.localized.contactPage.getInTouch}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex items-center p-4 bg-emerald-50 rounded-lg">
                        <Phone className="w-6 h-6 text-emerald-600 mr-4" />
                        <div>
                            <p className="text-sm text-emerald-800 uppercase font-bold font-sans mb-1">{content.localized.contactPage.labels.phone}</p>
                            <p className="text-lg font-bold text-gray-900 font-sans">{CONTACT_INFO.phone1}</p>
                            <p className="text-lg font-bold text-gray-900 font-sans">{CONTACT_INFO.phone2}</p>
                        </div>
                    </div>
                    <div className="flex items-center p-4 bg-emerald-50 rounded-lg">
                        <Mail className="w-6 h-6 text-emerald-600 mr-4" />
                        <div>
                            <p className="text-sm text-emerald-800 uppercase font-bold font-sans mb-1">{content.localized.contactPage.labels.email}</p>
                            <p className="text-lg font-bold text-gray-900 font-sans">{CONTACT_INFO.email}</p>
                        </div>
                    </div>
                </div>
             </div>

        </div>
      </div>
    </div>
  );
};