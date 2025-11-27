import React from 'react';
import { Code2 } from 'lucide-react';

export default function Skills({ skills }) {
  return (
    <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-sm border border-white/50 h-full hover:shadow-xl transition-shadow duration-300 animate-fade-in-up">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl">
          <Code2 size={24} />
        </div>
        <h3 className="text-2xl font-bold text-gray-900">Technical Skills</h3>
      </div>

      <div className="flex flex-wrap gap-3">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="px-4 py-2 bg-white text-gray-700 font-semibold rounded-lg border border-gray-200 hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700 transition-all duration-300 cursor-default shadow-sm hover:shadow-md hover:-translate-y-0.5"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
