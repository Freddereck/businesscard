'use client';

import { motion } from 'framer-motion';
import { useBackground } from '../context/BackgroundContext';

interface LanguageSwitcherProps {
  currentLang: 'ru' | 'en';
  onLanguageChange: (lang: 'ru' | 'en') => void;
}

export default function LanguageSwitcher({ currentLang, onLanguageChange }: LanguageSwitcherProps) {
  const { backgroundType } = useBackground();
  const isLightningTheme = backgroundType === 'lightning';
  return (
    <div className="flex items-center gap-2">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onLanguageChange('ru')}
        className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
          currentLang === 'ru'
            ? (isLightningTheme ? 'bg-gray-600 text-white' : 'bg-purple-500 text-white')
            : (isLightningTheme ? 'bg-gray-700 text-gray-400 hover:bg-gray-600 hover:text-gray-300' : 'bg-gray-700 text-gray-300 hover:bg-gray-600')
        }`}
      >
        RU
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onLanguageChange('en')}
        className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
          currentLang === 'en'
            ? (isLightningTheme ? 'bg-gray-600 text-white' : 'bg-purple-500 text-white')
            : (isLightningTheme ? 'bg-gray-700 text-gray-400 hover:bg-gray-600 hover:text-gray-300' : 'bg-gray-700 text-gray-300 hover:bg-gray-600')
        }`}
      >
        EN
      </motion.button>
    </div>
  );
} 