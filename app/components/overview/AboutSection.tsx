import React from 'react';
import { useBackground } from '../../context/BackgroundContext';

type AboutSectionProps = {
  t: typeof import('../../translations').translations['ru'];
  currentLang: 'ru' | 'en';
};

const AboutSection: React.FC<AboutSectionProps> = ({ t, currentLang }) => {
  const { backgroundType } = useBackground();
  const isLightningTheme = backgroundType === 'lightning';

  return (
    <section 
      id="about" 
      className="section"
      style={{
        filter: isLightningTheme ? 'grayscale(100%) contrast(120%) brightness(90%)' : 'none',
        transition: 'filter 0.5s ease-in-out'
      }}
    >
      <div className="container mx-auto px-4">
        <h2 className={`text-4xl md:text-5xl font-extrabold text-center mb-10 bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 text-transparent bg-clip-text animate-gradient-x ${
          isLightningTheme ? 'text-white' : ''
        }`}>
          {t.about.title}
        </h2>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Карточки */}
          <div className="flex flex-col gap-6">
            {/* Возраст */}
            <div className="group flex items-center gap-4 p-4 rounded-2xl border-2 border-transparent bg-white/5 hover:border-pink-400/60 transition-all duration-300 shadow-lg hover:scale-105">
              <span className="w-12 h-12 flex items-center justify-center rounded-xl text-2xl bg-purple-500/20 text-purple-400">🎂</span>
              <div>
                <div className="font-bold text-lg text-white">{t.about.age}</div>
                <div className="text-gray-300">24 года</div>
              </div>
            </div>
            {/* Местоположение */}
            <div className="group flex items-center gap-4 p-4 rounded-2xl border-2 border-transparent bg-white/5 hover:border-blue-400/60 transition-all duration-300 shadow-lg hover:scale-105">
              <span className="w-12 h-12 flex items-center justify-center rounded-xl text-2xl bg-blue-500/20 text-blue-400">🌍</span>
              <div>
                <div className="font-bold text-lg text-white">{t.about.location}</div>
                <div className="text-gray-300">Удалённо</div>
              </div>
            </div>
            {/* Статус */}
            <div className="group flex items-center gap-4 p-4 rounded-2xl border-2 border-transparent bg-white/5 hover:border-green-400/60 transition-all duration-300 shadow-lg hover:scale-105">
              <span className="w-12 h-12 flex items-center justify-center rounded-xl text-2xl bg-green-500/20 text-green-400">💼</span>
              <div>
                <div className="font-bold text-lg text-white">{t.about.status}</div>
                <div className="text-gray-300">{t.about.statusValue}</div>
              </div>
            </div>
            {/* Качества */}
            <div className="group flex items-center gap-4 p-4 rounded-2xl border-2 border-transparent bg-white/5 hover:border-pink-400/60 transition-all duration-300 shadow-lg hover:scale-105">
              <span className="w-12 h-12 flex items-center justify-center rounded-xl text-2xl bg-pink-500/20 text-pink-400">⭐</span>
              <div>
                <div className="font-bold text-lg text-white">{t.about.qualities}</div>
                <div className="text-gray-300">{t.about.qualitiesList}</div>
              </div>
            </div>
          </div>
          {/* Описание и теги */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/10 shadow-xl flex flex-col gap-6 animate-fade-in">
            <p className="text-lg text-white/90 leading-relaxed mb-2">
              {t.about.description}
            </p>
            <p className="text-white/80 mb-2">
              <span className="font-semibold text-pink-400">{t.about.additionalInfo}</span>
            </p>
            <p className="text-white/70">{t.about.conclusion}</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {['Full-Stack', 'Beginner', 'Team Lead', 'Community', 'Automation', 'Debian'].map(tag => (
                <span key={tag} className="px-3 py-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-semibold shadow hover:scale-110 transition">{tag}</span>
              ))}
            </div>
            <a href="/services" className={`inline-block mt-2 px-6 py-3 rounded-xl text-white font-bold shadow-lg hover:scale-105 transition-all duration-300 text-center focus:outline-none focus:ring-2 focus:ring-offset-2 ${
              isLightningTheme 
                ? 'bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 focus:ring-gray-400 grayscale contrast-125 brightness-110' 
                : 'bg-gradient-to-r from-pink-500 to-purple-500 hover:from-purple-500 hover:to-pink-500 focus:ring-pink-400'
            }`}>
              {currentLang === 'ru' ? 'Услуги' : 'Services'}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection; 