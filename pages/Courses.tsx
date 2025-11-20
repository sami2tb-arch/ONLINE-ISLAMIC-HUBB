import React from 'react';
import { CourseCard } from '../components/CourseCard';
import { CourseType } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

export const Courses: React.FC = () => {
  const { content } = useLanguage();
  const longTermCourses = content.courses.filter(c => c.type === CourseType.LONG_TERM);
  
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold text-emerald-900 mb-4">
            {content.localized.coursesPage.title}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {content.localized.coursesPage.subtitle}
          </p>
        </div>

        <div className="mb-16">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 border-l-4 pl-4 border-amber-500">
                {content.localized.coursesPage.longTerm}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {longTermCourses.map(course => (
                <CourseCard key={course.id} course={course} />
            ))}
            </div>
        </div>

        {/* Section for short term courses */}
        <div className="bg-emerald-900 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="text-2xl font-serif font-bold mb-4">
                {content.localized.coursesPage.shortTermTitle}
            </h2>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
                {content.localized.coursesPage.shortTermList.map((c, i) => (
                    <span key={i} className="bg-emerald-800 px-4 py-2 rounded-lg border border-emerald-700">
                        {c}
                    </span>
                ))}
            </div>
            <p className="text-emerald-200 text-sm">
                {content.localized.coursesPage.shortTermDesc}
            </p>
        </div>

      </div>
    </div>
  );
};