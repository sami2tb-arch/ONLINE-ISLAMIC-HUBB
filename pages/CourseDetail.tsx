import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Clock, Users, CheckCircle, BookOpen, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const CourseDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { content } = useLanguage();
  const course = content.courses.find(c => c.id === id);

  if (!course) {
    return <Navigate to="/courses" replace />;
  }

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header */}
      <div className="bg-emerald-900 text-white py-16">
        <div className="container mx-auto px-4">
          <Link to="/courses" className="text-emerald-300 text-sm hover:text-white mb-4 flex items-center w-fit">
             <ArrowLeft className="w-4 h-4 mr-2" />
             {content.localized.courseDetail.back}
          </Link>
          <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">
            {course.title}
          </h1>
          <div className="flex flex-wrap gap-6 text-emerald-100">
            <div className="flex items-center">
                <Clock className="w-5 h-5 text-amber-400 mr-2" />
                <span>{course.duration}</span>
            </div>
            <div className="flex items-center">
                <Users className="w-5 h-5 text-amber-400 mr-2" />
                <span>{course.audience}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-8">
        <div className="bg-white rounded-xl shadow-xl border border-gray-100 p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Left Content */}
            <div className="lg:col-span-2 space-y-10">
              
              <section>
                <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">
                  {content.localized.courseDetail.overview}
                </h2>
                <p className="text-gray-700 leading-relaxed text-lg">
                  {course.description}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">
                  {content.localized.courseDetail.features}
                </h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {course.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                            <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5 mr-3" />
                            <span className="text-gray-700">{feature}</span>
                        </li>
                    ))}
                </ul>
              </section>

              {/* Curriculum Rendering Logic */}
              <section>
                <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">
                  {content.localized.courseDetail.curriculum}
                </h2>
                
                {course.curriculum && (
                   <ul className="space-y-3">
                        {course.curriculum.map((item, i) => (
                            <li key={i} className="flex items-start bg-gray-50 p-3 rounded-lg">
                                <BookOpen className="w-5 h-5 text-amber-500 shrink-0 mt-0.5 mr-3" />
                                <span className="text-gray-800">{item}</span>
                            </li>
                        ))}
                   </ul>
                )}

                {course.semesterBreakdown && (
                    <div className="space-y-6">
                        {course.semesterBreakdown.map((sem, i) => (
                            <div key={i} className="border border-gray-200 rounded-lg overflow-hidden">
                                <div className="bg-emerald-50 px-4 py-2 font-bold text-emerald-800 border-b border-gray-200">
                                    {sem.semester} {content.localized.courseDetail.semester}
                                </div>
                                <div className="p-4">
                                    <ul className="list-disc list-inside space-y-1 text-gray-700">
                                        {sem.subjects.map((sub, j) => (
                                            <li key={j}>{sub}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {course.yearBreakdown && (
                    <div className="space-y-4">
                        {course.yearBreakdown.map((yr, i) => (
                            <div key={i} className="flex flex-col md:flex-row md:items-center border-b border-gray-100 pb-4 last:border-0">
                                <div className="md:w-32 font-bold text-emerald-700 mb-2 md:mb-0 shrink-0">{yr.year}</div>
                                <div className="text-gray-600 text-sm">
                                    {yr.subjects.join(", ")}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
              </section>
            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-1">
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 sticky top-24">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">
                        {content.localized.courseDetail.ready}
                    </h3>
                    <p className="text-sm text-gray-600 mb-6">
                        {content.localized.courseDetail.readyDesc}
                    </p>
                    <div className="space-y-4">
                        <Link to="/contact">
                            <Button className="w-full justify-center">
                                {content.localized.courseDetail.enrollBtn}
                            </Button>
                        </Link>
                        <Link to="/admissions">
                            <Button variant="outline" className="w-full justify-center">
                                {content.localized.courseDetail.rulesBtn}
                            </Button>
                        </Link>
                    </div>
                    <div className="mt-6 pt-6 border-t border-gray-200">
                        <h4 className="font-bold text-sm text-gray-800 mb-2">
                            {content.localized.courseDetail.questions}
                        </h4>
                        <p className="text-xs text-gray-500">
                            {content.localized.courseDetail.questionsDesc}
                        </p>
                    </div>
                </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};