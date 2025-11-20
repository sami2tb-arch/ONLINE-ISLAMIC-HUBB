import React from 'react';
import { Link } from 'react-router-dom';
import { Users, BookOpen, ArrowRight } from 'lucide-react';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full border border-gray-100 group">
      {/* Decorative Top Bar */}
      <div className="h-3 bg-gradient-to-r from-emerald-600 to-emerald-800"></div>
      
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <span className="inline-block px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-full uppercase tracking-wide">
            {course.duration}
          </span>
          <span className="text-xs font-medium text-gray-400 flex items-center">
             <BookOpen className="w-3 h-3 mr-1" />
             {course.type}
          </span>
        </div>

        <h3 className="text-2xl font-serif font-bold text-gray-900 mb-3 group-hover:text-emerald-700 transition-colors">
          {course.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-6 flex-1 leading-relaxed">
          {course.description}
        </p>
        
        <div className="space-y-3 mb-6">
            <div className="flex items-start text-sm text-gray-500">
                <Users className="w-4 h-4 mt-1 text-amber-500 shrink-0 mr-2" />
                <span className="leading-relaxed">{course.audience}</span>
            </div>
        </div>

        <Link 
          to={`/courses/${course.id}`}
          className="mt-auto flex items-center justify-center w-full px-4 py-3 border border-emerald-200 bg-emerald-50 text-emerald-800 font-medium rounded-lg hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all duration-200"
        >
          <span>View Details</span>
          <ArrowRight className="w-4 h-4 ml-2" />
        </Link>
      </div>
    </div>
  );
};