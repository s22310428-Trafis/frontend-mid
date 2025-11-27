
import React from 'react';
import { GraduationCap } from 'lucide-react';

export default function Education({ education }) {
    return (
        <section className="py-20 bg-white/40 backdrop-blur-md">
            <div className="max-w-4xl mx-auto px-6">
                <div className="flex items-center gap-4 mb-12 animate-fade-in-up">
                    <div className="p-4 bg-indigo-600 rounded-2xl text-white shadow-lg shadow-indigo-600/20">
                        <GraduationCap size={28} />
                    </div>
                    <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">Education</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {education.map((edu, index) => (
                        <div
                            key={edu.id}
                            className="bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-white/50 hover:border-indigo-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 animate-fade-in-up"
                            style={{ animationDelay: `${index * 0.1} s` }}
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="font-bold text-xl text-gray-900 mb-1">{edu.school}</h3>
                                    <p className="text-indigo-600 font-semibold">{edu.degree}</p>
                                </div>
                                <span className="text-xs font-bold uppercase tracking-wider text-gray-500 bg-white px-3 py-1 rounded-full border border-gray-200 shadow-sm">
                                    {edu.date}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

