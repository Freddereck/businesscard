'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { quotes } from '../data/quotes';
import { useBackground } from '../context/BackgroundContext';

interface QuoteBlockProps {
  currentLang: 'ru' | 'en';
}

export default function QuoteBlock({ currentLang }: QuoteBlockProps) {
  const { backgroundType } = useBackground();
  const isLightningTheme = backgroundType === 'lightning';
  const [currentQuote, setCurrentQuote] = useState(quotes[currentLang][0]);
  const [isVisible, setIsVisible] = useState(true);
  const [previousIndex, setPreviousIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        // Получаем случайный индекс, отличный от предыдущего
        let randomIndex;
        do {
          randomIndex = Math.floor(Math.random() * quotes[currentLang].length);
        } while (randomIndex === previousIndex);
        
        setPreviousIndex(randomIndex);
        setCurrentQuote(quotes[currentLang][randomIndex]);
        setIsVisible(true);
      }, 500);
    }, 10000);

    return () => clearInterval(interval);
  }, [currentLang, previousIndex]);

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8">
      <AnimatePresence mode="wait">
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className={`backdrop-blur-lg rounded-2xl p-8 border relative overflow-hidden ${
              isLightningTheme 
                ? 'bg-gray-600/20 border-gray-500/30 grayscale contrast-125 brightness-110' 
                : 'bg-white/5 border-white/10'
            }`}
          >
            {/* Декоративные элементы */}
            <div className={`absolute top-0 left-0 w-32 h-32 rounded-full blur-3xl -translate-x-16 -translate-y-16 ${
              isLightningTheme ? 'bg-gray-500/20' : 'bg-purple-500/10'
            }`} />
            <div className={`absolute bottom-0 right-0 w-32 h-32 rounded-full blur-3xl translate-x-16 translate-y-16 ${
              isLightningTheme ? 'bg-gray-400/20' : 'bg-pink-500/10'
            }`} />
            
            {/* Цитата */}
            <div className="relative z-10">
              <svg
                className={`w-8 h-8 mb-4 ${
                  isLightningTheme ? 'text-gray-400' : 'text-purple-400'
                }`}
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className={`text-xl md:text-2xl mb-4 leading-relaxed ${
                isLightningTheme ? 'text-gray-300' : 'text-white/90'
              }`}>
                {currentQuote.text}
              </p>
              <p className={`text-right font-medium ${
                isLightningTheme ? 'text-gray-400' : 'text-purple-400'
              }`}>
                — {currentQuote.author}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
} 