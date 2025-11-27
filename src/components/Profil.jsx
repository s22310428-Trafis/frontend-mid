
import React from 'react';
import { Download, ArrowRight } from 'lucide-react';

export default function Profil({ name, title, bio, Picture }) {
  return (
    <section className="relative pt-32 pb-40 md:pt-48 md:pb-60 overflow-hidden">
      {/* Glass Background */}
      <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px] z-0"></div>

      <div className="max-w-6xl mx-auto px-6 flex flex-col-reverse md:flex-row items-center justify-between gap-12 relative z-10">

        {/* Text Content */}
        <div className="flex-1 text-center md:text-left animate-fade-in-up">
          <div className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wide text-blue-700 bg-blue-100/80 backdrop-blur-sm rounded-full border border-blue-200 shadow-sm">
            AVAILABLE FOR HIRE
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight mb-6 leading-tight">
            Hi, I'm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 drop-shadow-sm">
              {name}
            </span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-700 mb-8">
            {title}
          </h2>
          <p className="text-lg md:text-xl text-gray-700 mb-10 leading-relaxed max-w-lg mx-auto md:mx-0 font-medium">
            {bio}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-5">
            <button className="px-8 py-4 bg-gray-900 text-white font-bold rounded-xl shadow-lg hover:bg-gray-800 hover:scale-105 hover:shadow-xl transition-all duration-300 flex items-center gap-3 group">
              Download CV <Download size={20} className="group-hover:translate-y-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-white/80 backdrop-blur-md text-gray-900 font-bold rounded-xl shadow-md border border-white/50 hover:bg-white hover:scale-105 hover:shadow-lg transition-all duration-300 flex items-center gap-3 group">
              Contact Me <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Image */}
        <div className="flex-1 flex justify-center md:justify-end relative animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="relative w-72 h-72 md:w-96 md:h-96 group">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-[2.5rem] rotate-6 opacity-40 group-hover:rotate-12 transition-transform duration-500 blur-xl"></div>
            <div className="absolute inset-0 bg-white/30 backdrop-blur-sm rounded-[2.5rem] -rotate-3 group-hover:-rotate-6 transition-transform duration-500 border border-white/50"></div>
            <img
              src={Picture.startsWith('/') ? Picture : `/${Picture}`}
              alt={name}
              className="relative w-full h-full object-cover rounded-[2.5rem] shadow-2xl border-4 border-white/80 group-hover:scale-[1.02] transition-transform duration-500"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
