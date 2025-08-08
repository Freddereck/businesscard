'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { translations } from './translations';

import AnimatedSection from './components/AnimatedSection';
import Header from './components/overview/Header';
import HeroSection from './components/overview/HeroSection';
import AboutSection from './components/overview/AboutSection';
import ExperienceSection from './components/overview/ExperienceSection';
import ProjectsSection from './components/overview/ProjectsSection';

export default function Home() {
  const [currentLang, setCurrentLang] = useState<'ru' | 'en'>('ru');
  const t = translations[currentLang];

  // Добавляем состояние для мобильного меню
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [activeTab, setActiveTab] = useState('discord');
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [isImageZoomed, setIsImageZoomed] = useState(false); // Состояние для зума

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState({
    loading: false,
    success: false,
    error: false
  });

  // Функция для установки активного изображения и сброса зума
  const handleSetImage = (image: string | null) => {
    setActiveImage(image);
    setIsImageZoomed(false); // Сбрасываем зум при смене/закрытии картинки
  }

  // Добавляем объект с изображениями для проектов
  const projectImages = {
    robinMain: [
      '/images/projects/robinmain-1.png', '/images/projects/robinmain-2.png', '/images/projects/robinmain-3.png', '/images/projects/robinmain-4.png',
      '/images/projects/robinmain-5.png', '/images/projects/robinmain-6.png', '/images/projects/robinmain-7.png', '/images/projects/robinmain-8.png',
      '/images/projects/robinmain-9.png', '/images/projects/robinmain-10.png', '/images/projects/robinmain-11.png', '/images/projects/robinmain-12.png'
      ], // Обновляем пути для RobinMain
    robinStaff: [
        '/images/projects/robinstaff-1.png', '/images/projects/robinstaff-2.png', '/images/projects/robinstaff-3.png',
        '/images/projects/robinstaff-4.png', '/images/projects/robinstaff-5.png', '/images/projects/robinstaff-6.png', '/images/projects/robinstaff-7.png'
        ], // Добавляем новые пути для RobinStaff
    robinCards: [
      '/images/projects/robincards-1.png',
      '/images/projects/robincards-2.png',
      '/images/projects/robincards-3.png',
      '/images/projects/robincards-4.png',
      '/images/projects/robincards-5.png'
    ],
    standoffer: ['/images/projects/placeholders/standoffer-1.png', '/images/projects/placeholders/standoffer-2.png'],
    grisha: ['/images/projects/placeholders/grisha-1.png', '/images/projects/placeholders/grisha-2.png'],
    velyateammates: ['/images/projects/teammates-1.png', '/images/projects/teammates-2.png', '/images/projects/teammates-3.png', '/images/projects/teammates-4.png'],
    robinanonim: ['/images/projects/anonimka.png', '/images/projects/anonimka1.png'],
    oceanstudio: ['/images/projects/placeholders/ocean-1.png', '/images/projects/placeholders/ocean-2.png']
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus({ loading: true, success: false, error: false });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          ...formData
        }),
      });

      const data = await response.json();
      if (data.success) {
        setFormStatus({ loading: false, success: true, error: false });
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setFormStatus({ loading: false, success: false, error: false }), 5000);
      } else {
        throw new Error('Ошибка отправки');
      }
    } catch {
      setFormStatus({ loading: false, success: false, error: true });
      setTimeout(() => setFormStatus({ loading: false, success: false, error: false }), 5000);
    }
  };

  return (
    <div className="flex flex-col min-h-screen relative">
      {/* <ParticlesBackground /> */}
      {/* Декоративный элемент вне main и футера */}
      <motion.div
        className="fixed -right-48 -bottom-48 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none z-[-1]"
        animate={{
          rotate: 360,
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      <main className="flex-1 relative">
        {/* Навигация */}
        <Header
          currentLang={currentLang}
          onLanguageChange={setCurrentLang}
          isMobileMenuOpen={isMobileMenuOpen}
          setIsMobileMenuOpen={setIsMobileMenuOpen}
          t={t}
        />

        {/* Главный экран */}
        <HeroSection currentLang={currentLang} />

        {/* Секция 'Обо мне' */}
        <AboutSection currentLang={currentLang} t={t} />

        {/* Секция 'Опыт работы' */}
        <ExperienceSection currentLang={currentLang} />

        {/* Секция проектов */}
        <ProjectsSection
          t={t}
          currentLang={currentLang}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          activeProject={activeProject}
          setActiveProject={setActiveProject}
          projectImages={projectImages}
          activeImage={activeImage}
          setActiveImage={handleSetImage}
          isImageZoomed={isImageZoomed}
          setIsImageZoomed={setIsImageZoomed}
        />

        {/* Остальные секции с AnimatedSection */}
        <AnimatedSection id="contact" className="section">
          <div className="container mx-auto px-4">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-purple-500 to-pink-500 text-transparent bg-clip-text"
            >
              Связаться со мной
            </motion.h2>

            <div className="max-w-2xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10"
              >
                <form className="space-y-6" onSubmit={handleSubmit} autoComplete="off">
                  <div>
                    <label className="block text-sm font-medium mb-2">Ваше имя</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="Введите ваше имя"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      autoComplete="off"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      autoComplete="off"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Сообщение</label>
                    <textarea
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 h-32"
                      placeholder="Ваше сообщение..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      autoComplete="off"
                    ></textarea>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-white font-medium hover:opacity-90 transition-opacity relative"
                    disabled={formStatus.loading}
                  >
                    {formStatus.loading ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Отправка...
                      </div>
                    ) : formStatus.success ? (
                      <div className="flex items-center justify-center text-green-400">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                        Сообщение отправлено!
                      </div>
                    ) : formStatus.error ? (
                      <div className="flex items-center justify-center text-red-400">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                        Ошибка отправки
                      </div>
                    ) : (
                      'Отправить сообщение'
                    )}
                  </motion.button>
                </form>
              </motion.div>

              <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                <motion.a
                  href="mailto:mdeerickk@gmail.com"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  className="flex flex-col items-center p-6 bg-white/5 backdrop-blur-lg rounded-xl border border-white/10"
                >
                  <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="w-6 h-6 text-purple-400"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2zm0 4l8-5v2l-8 5v2z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold mb-2">Email</h3>
                  <p className="text-sm text-gray-400">mdeerickk@gmail.com</p>
                </motion.a>

                <motion.a
                  href="https://t.me/deryack"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ delay: 0.1 }}
                  className="flex flex-col items-center p-6 bg-white/5 backdrop-blur-lg rounded-xl border border-white/10"
                >
                  <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="w-6 h-6 text-blue-400"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .24z"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold mb-2">Telegram</h3>
                  <p className="text-sm text-gray-400">@deryack</p>
                </motion.a>

                <motion.a
                  href="https://discord.com/users/285161685193457664"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ delay: 0.2 }}
                  className="flex flex-col items-center p-6 bg-white/5 backdrop-blur-lg rounded-xl border border-white/10"
                >
                  <div className="w-12 h-12 bg-indigo-500/20 rounded-lg flex items-center justify-center mb-4">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="w-6 h-6 text-indigo-400"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.09.09 0 00-.07.03c-.18.33-.39.76-.53 1.09a16.09 16.09 0 00-4.8 0c-.14-.34-.35-.76-.54-1.09-.01-.02-.04-.03-.07-.03-1.5.26-2.93.71-4.27 1.33-.01 0-.02.01-.03.02-2.72 4.07-3.47 8.03-3.1 11.95 0 .02.01.04.03.05 1.8 1.32 3.53 2.12 5.24 2.65.03.01.06 0 .07-.02.4-.55.76-1.13 1.07-1.74.02-.04 0-.08-.04-.09-.57-.22-1.11-.48-1.64-.78-.04-.02-.04-.08-.01-.11.11-.08.22-.17.33-.25.02-.02.05-.02.07-.01 3.44 1.57 7.15 1.57 10.55 0 .02-.01.05-.01.07.01.11.09.22.17.33.26.04.03.04.09-.01.11-.52.31-1.07.56-1.64.78-.04.01-.05.06-.04.09.32.61.68 1.19 1.07 1.74.03.02.06.03.09.02 1.72-.53 3.45-1.33 5.25-2.65.02-.01.03-.03.03-.05.44-4.53-.73-8.46-3.1-11.95-.01-.01-.02-.02-.04-.02zM8.52 14.91c-1.03 0-1.89-.94-1.89-2.1s.84-2.1 1.89-2.1c1.06 0 1.9.94 1.89 2.1 0 1.16-.84 2.1-1.89 2.1zm6.97 0c-1.03 0-1.89-.94-1.89-2.1s.84-2.1 1.89-2.1c1.06 0 1.9.94 1.89 2.1 0 1.16-.83 2.1-1.89 2.1z"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold mb-2">Discord</h3>
                  <p className="text-sm text-gray-400">@deryack</p>
                </motion.a>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </main>
      {/* Footer */}
      <footer className="py-12 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center space-y-4">
          <p className="text-white/60">{t.footer.copyright}</p>
          <p className="text-white/40 text-sm max-w-2xl mx-auto">
            {currentLang === 'ru' 
              ? 'VELYAmedia является зарегистрированным товарным знаком. Данный сайт не является официальным представительством VELYAmedia и не связан с ним. Все упоминания VELYAmedia используются исключительно в информационных целях.'
              : 'VELYAmedia is a registered trademark. This website is not an official representative of VELYAmedia and is not affiliated with it. All mentions of VELYAmedia are used for informational purposes only.'}
          </p>
          <a
            href="/terms"
            className="inline-block text-sm text-blue-400 hover:text-blue-300 underline focus:outline-none focus:ring-2 focus:ring-blue-500 rounded transition"
            aria-label={currentLang === 'ru' ? 'Условия работы' : 'Terms of Service'}
            tabIndex={0}
          >
            {t.footer.terms}
          </a>
        </div>
      </footer>
    </div>
  );
}
