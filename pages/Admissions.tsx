import React, { useState } from 'react';
import { AlertTriangle, FileCheck, ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/Button';

export const Admissions: React.FC = () => {
  const { content } = useLanguage();
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate API call
    setTimeout(() => {
        setFormStatus('success');
    }, 1500);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold text-emerald-900 mb-4">
            {content.localized.admissionsPage.title}
          </h1>
          <p className="text-lg text-gray-600">
            {content.localized.admissionsPage.subtitle}
          </p>
        </div>

        <div className="space-y-8 mb-16">
          {content.rules.map((section, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-emerald-700 px-6 py-4 flex items-center">
                <FileCheck className="w-6 h-6 text-amber-400 mr-3" />
                <h2 className="text-xl font-bold text-white">{section.category}</h2>
              </div>
              <div className="p-6">
                <ul className="space-y-4">
                  {section.items.map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold mt-0.5 mr-3">
                        {i + 1}
                      </span>
                      <span className="text-gray-700 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-xl">
             <div className="flex items-start">
                <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mr-3" />
                <div>
                    <h3 className="font-bold text-amber-800 text-lg mb-2">
                        {content.localized.admissionsPage.policyTitle}
                    </h3>
                    <p className="text-amber-700 text-sm leading-relaxed">
                        {content.localized.admissionsPage.policyDesc}
                    </p>
                </div>
             </div>
          </div>
        </div>

        {/* FAQs Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8 mb-16">
             <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {content.localized.contactPage.faqTitle}
             </h2>
             <div className="space-y-4">
                {content.faqs.map((faq, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg bg-gray-50/50">
                        <button 
                            className="w-full flex justify-between items-center p-4 text-left font-bold text-gray-800 hover:bg-emerald-50 transition-colors"
                            onClick={() => toggleFaq(index)}
                        >
                            {faq.question}
                            {activeFaq === index ? <ChevronUp className="w-4 h-4 text-emerald-600" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                        </button>
                        {activeFaq === index && (
                            <div className="p-4 pt-0 text-gray-700 text-sm leading-relaxed border-t border-gray-100 mt-2 bg-white rounded-b-lg">
                                {faq.answer}
                            </div>
                        )}
                    </div>
                ))}
             </div>
        </div>

        {/* Enrollment Form Section */}
        <div id="enrollment-form" className="bg-white p-8 md:p-10 rounded-xl shadow-lg border-t-4 border-emerald-600">
            {formStatus === 'success' ? (
                <div className="text-center py-12">
                    <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        {content.localized.contactPage.successTitle}
                    </h3>
                    <p className="text-gray-600 mb-8">
                        {content.localized.contactPage.successDesc}
                    </p>
                    <Button className="w-full" onClick={() => setFormStatus('idle')}>
                        {content.localized.contactPage.submitAnother}
                    </Button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">
                            {content.localized.contactPage.formTitle}
                        </h2>
                        <p className="text-gray-600">
                            {content.localized.contactPage.formDesc}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-900 mb-2">
                                {content.localized.contactPage.labels.name}
                            </label>
                            <input required type="text" className="w-full bg-white text-gray-900 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 p-3" placeholder="Full Name" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-900 mb-2">
                                {content.localized.contactPage.labels.age}
                            </label>
                            <input required type="number" min="5" className="w-full bg-white text-gray-900 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 p-3" placeholder="Years" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-900 mb-2">
                            {content.localized.contactPage.labels.gender}
                        </label>
                        <select required className="w-full bg-white text-gray-900 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 p-3">
                            <option value="">{content.localized.contactPage.labels.selectGender}</option>
                            <option value="male">{content.localized.contactPage.labels.male}</option>
                            <option value="female">{content.localized.contactPage.labels.female}</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-900 mb-2">
                            {content.localized.contactPage.labels.course}
                        </label>
                        <select required className="w-full bg-white text-gray-900 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 p-3">
                            <option value="">{content.localized.contactPage.labels.selectCourse}</option>
                            {content.courses.map(c => (
                                <option key={c.id} value={c.id}>{c.title}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-900 mb-2">
                            {content.localized.contactPage.labels.phone}
                        </label>
                        <input required type="tel" className="w-full bg-white text-gray-900 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 p-3 font-sans" placeholder="+91 ..." />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-900 mb-2">
                            {content.localized.contactPage.labels.email}
                        </label>
                        <input required type="email" className="w-full bg-white text-gray-900 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 p-3 font-sans" placeholder="you@example.com" />
                    </div>

                    <Button type="submit" className="w-full justify-center py-4 text-lg font-bold shadow-lg mt-2" disabled={formStatus === 'submitting'}>
                        {formStatus === 'submitting' ? 'Processing...' : content.localized.contactPage.labels.submit}
                    </Button>
                    
                    <p className="text-xs text-center text-gray-500 mt-4">
                        {content.localized.contactPage.disclaimer}
                    </p>
                </form>
            )}
        </div>

      </div>
    </div>
  );
};