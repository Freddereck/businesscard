import { motion } from 'framer-motion';
import LanguageSwitcher from '../LanguageSwitcher';
import RobinLogo from '../RobinLogo';
import { useBackground } from '../../context/BackgroundContext';
import React from 'react';

type HeaderProps = {
  currentLang: 'ru' | 'en';
  onLanguageChange: (lang: 'ru' | 'en') => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
  t: typeof import('../../translations').translations['ru'];
};

const Header: React.FC<HeaderProps> = ({
  currentLang,
  onLanguageChange,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  t,
}) => {
  const { backgroundType } = useBackground();
  const isLightningTheme = backgroundType === 'lightning';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-lg">
      <div className="w-full max-w-7xl mx-auto px-2 sm:px-4 py-2 sm:py-4">
        <div className="flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3"
          >
            {isLightningTheme && (
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <RobinLogo size="sm" />
              </motion.div>
            )}
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-transparent bg-clip-text">
              Дерик
            </span>
          </motion.div>
          <div className="flex items-center gap-8">
            {/* Десктопное меню */}
            <div className="hidden md:flex items-center gap-8">
              {['home', 'about', 'experience', 'projects', 'contact'].map((item) => (
                <motion.a
                  key={item}
                  href={item === 'home' ? '#' : `#${item}`}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  {t.nav[item as keyof typeof t.nav]}
                </motion.a>
              ))}
              <a href="/dashboard" className={`block px-4 py-2 rounded-lg text-white font-medium transition-all duration-300 shadow-lg text-center ${
                isLightningTheme 
                  ? 'bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 hover:shadow-gray-500/25 grayscale contrast-125 brightness-110' 
                  : 'bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 hover:shadow-indigo-500/25'
              }`}>
                {currentLang === 'ru' ? 'Дискорд Панель' : 'Discord Panel'}
              </a>
              <a href="/services" className={`block px-4 py-2 rounded-lg text-white font-medium transition-all duration-300 shadow-lg text-center ${
                isLightningTheme 
                  ? 'bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 hover:shadow-gray-500/25 grayscale contrast-125 brightness-110' 
                  : 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 hover:shadow-green-500/25'
              }`}>
                {currentLang === 'ru' ? 'Услуги' : 'Services'}
              </a>
              <motion.a
                href="https://www.donationalerts.com/r/mderick"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className={`px-4 py-2 rounded-lg text-white font-medium transition-all duration-300 shadow-lg ${
                  isLightningTheme 
                    ? 'bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 hover:shadow-gray-500/25 grayscale contrast-125 brightness-110' 
                    : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 hover:shadow-purple-500/25'
                }`}
              >
                {currentLang === 'ru' ? 'Поддержать' : 'Donate'}
              </motion.a>
            </div>

            {/* Кнопка мобильного меню */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-white/80 hover:text-white transition-colors"
              aria-label="Открыть мобильное меню"
              tabIndex={0}
              onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') setIsMobileMenuOpen(!isMobileMenuOpen); }}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>

            <LanguageSwitcher currentLang={currentLang} onLanguageChange={onLanguageChange} />
          </div>
        </div>

        {/* Мобильное меню */}
        <motion.div
          initial={false}
          animate={{
            height: isMobileMenuOpen ? 'auto' : 0,
            opacity: isMobileMenuOpen ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden"
        >
          <div className="py-4 space-y-4">
            {['home', 'about', 'experience', 'projects', 'contact'].map((item) => (
              <motion.a
                key={item}
                href={item === 'home' ? '#' : `#${item}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="block text-white/80 hover:text-white transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t.nav[item as keyof typeof t.nav]}
              </motion.a>
            ))}
            <a
              href="/services"
              className={`block px-4 py-2 rounded-lg text-white font-medium transition-all duration-300 shadow-lg text-center ${
                isLightningTheme 
                  ? 'bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 hover:shadow-gray-500/25 grayscale contrast-125 brightness-110' 
                  : 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 hover:shadow-green-500/25'
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {currentLang === 'ru' ? 'Услуги' : 'Services'}
            </a>
            <motion.a
              href="https://www.donationalerts.com/r/mderick"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className={`block px-4 py-2 rounded-lg text-white font-medium transition-all duration-300 shadow-lg text-center ${
                isLightningTheme 
                  ? 'bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 hover:shadow-gray-500/25 grayscale contrast-125 brightness-110' 
                  : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 hover:shadow-purple-500/25'
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {currentLang === 'ru' ? 'Поддержать' : 'Donate'}
            </motion.a>
          </div>
        </motion.div>
      </div>
    </nav>
  );
};

export default Header; 