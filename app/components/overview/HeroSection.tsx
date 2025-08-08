import { motion } from 'framer-motion';
import BirthdayCountdown from '../BirthdayCountdown';
import QuoteBlock from '../QuoteBlock';
import TrueFocus from '../TextFocus/truefocus';
import RobinLogo from '../RobinLogo';
import { useBackground } from '../../context/BackgroundContext';
import React from 'react';

type HeroSectionProps = {
  currentLang: 'ru' | 'en';
};

const HeroSection: React.FC<HeroSectionProps> = ({ currentLang }) => {
  const { backgroundType } = useBackground();
  const isLightningTheme = backgroundType === 'lightning';

  return (
    <section className="h-screen flex items-center justify-center relative overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        {/* Robin Logo для темы молнии */}
        {isLightningTheme && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex justify-center mb-6"
          >
            <RobinLogo size="lg" />
          </motion.div>
        )}
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4"
        >
          {isLightningTheme ? (
            <TrueFocus
              sentence={currentLang === 'ru' ? 'Привет, я Дерик' : 'Hi, I\'m Derick'}
              manualMode={false}
              blurAmount={3}
              borderColor="#a855f7"
              glowColor="rgba(168, 85, 247, 0.6)"
              animationDuration={0.5}
              pauseBetweenAnimations={0.8}
            />
          ) : (
            <h1 className="text-4xl md:text-6xl font-bold">
              {currentLang === 'ru' ? 'Привет, я Дерик' : 'Hi, I\'m Derick'}
            </h1>
          )}
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          {isLightningTheme ? (
            <TrueFocus
              sentence={currentLang === 'ru' 
                ? 'Digital-продюсер / Разработчик Ботов / Комьюнити-менеджер'
                : 'Digital Producer / Bot Developer / Community Manager'}
              manualMode={false}
              blurAmount={2}
              borderColor="#8b5cf6"
              glowColor="rgba(139, 92, 246, 0.5)"
              animationDuration={0.6}
              pauseBetweenAnimations={1}
            />
          ) : (
            <h2 className="text-xl md:text-2xl text-purple-400">
              {currentLang === 'ru' 
                ? 'Digital-продюсер / Разработчик Ботов / Комьюнити-менеджер'
                : 'Digital Producer / Bot Developer / Community Manager'}
            </h2>
          )}
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto" 
        >
          {currentLang === 'ru' 
            ? 'Помогаю брендам развивать комьюнити, автоматизировать взаимодействие и создавать продукты, которые говорят с людьми на их языке.'
            : 'Helping brands develop communities, automate interactions, and create products that speak to people in their language.'}
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-center flex-wrap gap-4 mb-8"
        >
          <a 
            href="#projects" 
            className={`px-6 py-3 transition-colors rounded-lg text-white font-medium ${
              isLightningTheme 
                ? 'bg-gray-600 hover:bg-gray-700 grayscale contrast-125 brightness-110' 
                : 'bg-purple-600 hover:bg-purple-700'
            }`}
          >
            {currentLang === 'ru' ? 'Посмотреть проекты' : 'View Projects'}
          </a>
          <a
            href="#contact" 
            className={`px-6 py-3 transition-colors rounded-lg text-white font-medium ${
              isLightningTheme 
                ? 'bg-gray-500/20 hover:bg-gray-600/30 grayscale contrast-125 brightness-110' 
                : 'bg-white/10 hover:bg-white/20'
            }`}
          >
            {currentLang === 'ru' ? 'Связаться со мной' : 'Contact Me'}
          </a>
          <a 
            href="#about" 
            className={`px-6 py-3 transition-colors rounded-lg text-white font-medium ${
              isLightningTheme 
                ? 'bg-gray-400/10 hover:bg-gray-500/20 grayscale contrast-125 brightness-110' 
                : 'bg-white/5 hover:bg-white/10'
            }`}
          >
            {currentLang === 'ru' ? 'Узнать больше' : 'Learn More'}
          </a>
        </motion.div>

        {/* Счётчик до дня рождения */}
        <BirthdayCountdown />

        <QuoteBlock currentLang={currentLang} />
      </div>
      {/* Декоративные элементы, если есть, можно добавить тут */}
    </section>
  );
};

export default HeroSection; 