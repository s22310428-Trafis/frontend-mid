import React from 'react';
import { Heart } from 'lucide-react';

export default function Hobby({ hobbies }) {
  return (
    <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-sm border border-white/50 h-full hover:shadow-xl transition-shadow duration-300 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-pink-100 text-pink-600 rounded-xl">
          <Heart size={24} />
        </div>
        <h3 className="text-2xl font-bold text-gray-900">Hobbies & Interests</h3>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {hobbies.map((hobby, index) => (
          <div key={index} className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-100 hover:border-pink-200 hover:shadow-md transition-all duration-300">
            <div className="w-2.5 h-2.5 bg-pink-500 rounded-full shadow-sm shadow-pink-500/50"></div>
            <span className="text-gray-700 font-semibold">{hobby}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
