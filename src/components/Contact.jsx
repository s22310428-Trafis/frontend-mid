import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Instagram } from 'lucide-react';

export default function Contact({ email, phone, location, socials }) {
    return (
        <section className="py-16 bg-gray-900 text-white">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <h2 className="text-3xl font-bold mb-8">Get In Touch</h2>
                <p className="text-gray-400 mb-12 max-w-xl mx-auto">
                    I'm currently open to new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    <div className="flex flex-col items-center gap-3 p-6 bg-gray-800 rounded-xl hover:bg-gray-750 transition-colors">
                        <div className="p-3 bg-blue-500/10 text-blue-400 rounded-full">
                            <Mail size={24} />
                        </div>
                        <h3 className="font-semibold">Email</h3>
                        <p className="text-gray-400 text-sm">{email}</p>
                    </div>

                    <div className="flex flex-col items-center gap-3 p-6 bg-gray-800 rounded-xl hover:bg-gray-750 transition-colors">
                        <div className="p-3 bg-green-500/10 text-green-400 rounded-full">
                            <Phone size={24} />
                        </div>
                        <h3 className="font-semibold">Phone</h3>
                        <p className="text-gray-400 text-sm">{phone}</p>
                    </div>

                    <div className="flex flex-col items-center gap-3 p-6 bg-gray-800 rounded-xl hover:bg-gray-750 transition-colors">
                        <div className="p-3 bg-red-500/10 text-red-400 rounded-full">
                            <MapPin size={24} />
                        </div>
                        <h3 className="font-semibold">Location</h3>
                        <p className="text-gray-400 text-sm">{location}</p>
                    </div>
                </div>

                <div className="flex justify-center gap-6">
                    {socials?.LinkedIn && (
                        <a href={socials.LinkedIn} target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-800 rounded-full hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1">
                            <Linkedin size={20} />
                        </a>
                    )}
                    {socials?.GitHub && (
                        <a href={socials.GitHub} target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 hover:text-white transition-all transform hover:-translate-y-1">
                            <Github size={20} />
                        </a>
                    )}
                    {socials?.Instagram && (
                        <a href={socials.Instagram} target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-800 rounded-full hover:bg-pink-600 hover:text-white transition-all transform hover:-translate-y-1">
                            <Instagram size={20} />
                        </a>
                    )}
                </div>

                <div className="mt-12 pt-8 border-t border-gray-800 text-gray-500 text-sm">
                    © {new Date().getFullYear()} Trafis Lompoliuw. All rights reserved.
                </div>
            </div>
        </section>
    );
}
