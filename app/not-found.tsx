"use client";
import Link from "next/link";
import { useState } from "react";
import { translations } from "./translations";
import { IBM_Plex_Sans } from 'next/font/google';

const ibmPlex = IBM_Plex_Sans({ subsets: ['latin', 'cyrillic'], weight: ['400', '500', '700'] });

export default function NotFoundPage() {
  const [currentLang, setCurrentLang] = useState<'ru' | 'en'>("ru");
  const t = translations[currentLang].notFound;

  return (
    <div className={ibmPlex.className + " min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black py-16 px-4"}>
      <div className="flex justify-end mb-4 w-full max-w-2xl">
        <button
          onClick={() => setCurrentLang('ru')}
          className={`px-3 py-1 rounded-full text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${currentLang === 'ru' ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
          aria-label="Русский"
          tabIndex={0}
        >
          RU
        </button>
        <button
          onClick={() => setCurrentLang('en')}
          className={`ml-2 px-3 py-1 rounded-full text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${currentLang === 'en' ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
          aria-label="English"
          tabIndex={0}
        >
          EN
        </button>
      </div>
      <div className="flex flex-col items-center max-w-2xl w-full bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 shadow-xl animate-fade-in">
        <div className="flex flex-col items-center mb-6">
          <span className="text-7xl md:text-8xl font-extrabold bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text select-none">404</span>
          <span className="text-3xl md:text-4xl font-bold text-white mt-2 mb-2 text-center">{t.title}</span>
          <span className="text-gray-400 text-lg text-center mb-4">{t.description}</span>
        </div>
        <div className="flex gap-4 flex-wrap justify-center mb-6">
          <Link href="/" className="button-primary">{t.home}</Link>
          <Link href="/services" className="button-secondary">{t.services}</Link>
          <Link href="/#contact" className="button-secondary">{t.contact}</Link>
        </div>
        <div className="mt-4 flex flex-col items-center">
          <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="60" cy="60" r="56" stroke="#6366f1" strokeWidth="8" fill="#18181b" />
            <ellipse cx="60" cy="80" rx="24" ry="8" fill="#6366f1" fillOpacity="0.15" />
            <ellipse cx="45" cy="55" rx="6" ry="8" fill="#6366f1" />
            <ellipse cx="75" cy="55" rx="6" ry="8" fill="#6366f1" />
            <ellipse cx="60" cy="75" rx="12" ry="6" fill="#6366f1" />
            <circle cx="45" cy="55" r="2" fill="#fff" />
            <circle cx="75" cy="55" r="2" fill="#fff" />
          </svg>
          <span className="text-gray-500 text-sm mt-2">{currentLang === 'ru' ? 'Вы попали на несуществующую страницу.' : 'You have reached a non-existent page.'}</span>
        </div>
      </div>
    </div>
  );
} 