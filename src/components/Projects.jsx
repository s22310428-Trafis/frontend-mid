import React from 'react';
import { FolderGit2, ExternalLink } from 'lucide-react';

export default function Projects({ projects }) {
    return (
        <section className="py-20 bg-white/30 backdrop-blur-sm">
            <div className="max-w-6xl mx-auto px-6">
                <div className="flex items-center gap-4 mb-12 animate-fade-in-up">
                    <div className="p-4 bg-purple-600 rounded-2xl text-white shadow-lg shadow-purple-600/20">
                        <FolderGit2 size={28} />
                    </div>
                    <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">Featured Projects</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <div
                            key={project.id}
                            className="group bg-white/80 backdrop-blur-md rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-white/50 flex flex-col h-full animate-fade-in-up"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="h-56 bg-gray-100 relative overflow-hidden">
                                {/* Placeholder for project image if available, or a gradient pattern */}
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-indigo-600 opacity-90 group-hover:scale-110 transition-transform duration-700"></div>

                                {/* Overlay Content */}
                                <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20 backdrop-blur-[2px]">
                                    <a
                                        href={project.link}
                                        className="px-6 py-2 bg-white text-purple-700 font-bold rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-lg"
                                    >
                                        View Project
                                    </a>
                                </div>

                                <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-4xl opacity-30 group-hover:opacity-0 transition-opacity duration-300">
                                    {project.title[0]}
                                </div>
                            </div>

                            <div className="p-8 flex flex-col flex-grow">
                                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-gray-600 text-sm mb-6 flex-grow leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tech.map((tech, index) => (
                                        <span key={index} className="px-3 py-1 bg-purple-50 text-purple-700 text-xs font-bold uppercase tracking-wider rounded-full border border-purple-100">
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center gap-4 mt-auto pt-6 border-t border-gray-100">
                                    <a href={project.link} className="flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-purple-600 transition-colors group/link">
                                        <ExternalLink size={16} className="group-hover/link:scale-110 transition-transform" />
                                        Live Demo
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
