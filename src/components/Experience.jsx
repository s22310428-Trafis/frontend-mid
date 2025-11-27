import React from 'react';
import { Briefcase } from 'lucide-react';

export default function Experience({ experience }) {
  return (
    <section className="py-20 bg-white/30 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-12 animate-fade-in-up">
          <div className="p-4 bg-blue-600 rounded-2xl text-white shadow-lg shadow-blue-600/20">
            <Briefcase size={28} />
          </div>
          <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">Experience</h2>
        </div>

        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-blue-200 before:via-blue-100 before:to-transparent">
          {experience.map((job, index) => (
            <div
              key={job.id}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >

              {/* Icon */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-blue-100 group-[.is-active]:bg-blue-600 text-blue-600 group-[.is-active]:text-white shadow-lg shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-colors duration-300">
                <Briefcase size={16} />
              </div>

              {/* Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-sm border border-white/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group-hover:border-blue-200">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3">
                  <h3 className="font-bold text-xl text-gray-900">{job.role}</h3>
                  <time className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-100 mt-2 sm:mt-0">{job.date}</time>
                </div>
                <div className="text-gray-600 font-semibold mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                  {job.company}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{job.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
