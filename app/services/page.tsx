'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import LanguageSwitcher from '../components/LanguageSwitcher';
import ParticlesBackground from '../components/ParticlesBackground';
import Link from 'next/link';
import { FaStar, FaHandshake, FaLock, FaComments, FaTelegramPlane, FaTimes, FaCopy, FaCheck } from 'react-icons/fa';

export default function Services() {
  const [currentLang, setCurrentLang] = useState<'ru' | 'en'>('ru');

  // Добавляем состояние для мобильного меню
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const [modalTag, setModalTag] = useState<string | null>(null);
  const [copySuccess, setCopySuccess] = useState(false);

  // Закрытие по Esc
  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);

  // Закрытие по клику вне окна
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (modalRef.current && e.target === modalRef.current) setIsModalOpen(false);
  };

  const services = [
    {
      title: currentLang === 'ru' ? 'Сайт, Бэкенд / Фронтенд (Express, Next.js)' : 'Website, Backend / Frontend (Express, Next.js)',
      description: currentLang === 'ru'
        ? 'Современная разработка сайтов и приложений на Express и Next.js. Красивый UI/UX, адаптация под ваши задачи, быстрая реализация и поддержка.'
        : 'Modern website and app development with Express and Next.js. Beautiful UI/UX, tailored to your needs, fast delivery and support.',
      price: 'от 10,000 ₽',
      features: [
        currentLang === 'ru' ? 'Современный стек (Express, Next.js, React)' : 'Modern stack (Express, Next.js, React)',
        currentLang === 'ru' ? 'Адаптивный дизайн и мобильная оптимизация' : 'Responsive design & mobile optimization',
        currentLang === 'ru' ? 'Быстрый запуск и SEO' : 'Fast launch & SEO',
        currentLang === 'ru' ? 'Поддержка и развитие' : 'Support & growth',
        currentLang === 'ru' ? 'Индивидуальный подход' : 'Personal approach',
      ],
      tag: currentLang === 'ru' ? 'Сайт/Express/Next.js' : 'Website/Express/Next.js',
      isNew: true,
      emoji: '🚀',
    },
    {
      title: currentLang === 'ru' ? 'Discord: сервера и боты' : 'Discord: Servers & Bots',
      description: currentLang === 'ru'
        ? 'Комплексная настройка Discord-серверов, создание и интеграция ботов, автоматизация, модерация, экономика, развлечения и поддержка под любые задачи.'
        : 'Comprehensive Discord server setup, bot creation and integration, automation, moderation, economy, entertainment, and support for any needs.',
      price: 'от 2,000 ₽',
      features: [
        currentLang === 'ru' ? 'Настройка структуры каналов и ролей' : 'Channel and role structure setup',
        currentLang === 'ru' ? 'Системы модерации и управления' : 'Moderation and management systems',
        currentLang === 'ru' ? 'Экономика, уровни, мини-игры' : 'Economy, levels, mini-games',
        currentLang === 'ru' ? 'Создание и интеграция Discord ботов' : 'Discord bot creation and integration',
        currentLang === 'ru' ? 'Автоматизация процессов' : 'Process automation',
        currentLang === 'ru' ? 'Развлекательные функции' : 'Entertainment features',
        currentLang === 'ru' ? 'Техническая поддержка' : 'Technical support',
        currentLang === 'ru' ? 'Поддержка и обновления' : 'Support and updates'
      ],
      tag: 'Discord',
    },
    {
      title: currentLang === 'ru' ? 'Администрирование сообщества' : 'Community Administration',
      description: currentLang === 'ru'
        ? 'Управление и развитие вашего сообщества: модерация, мероприятия, активность'
        : 'Management and development of your community: moderation, events, activity',
      price: 'от 15,000 ₽',
      features: [
        currentLang === 'ru' ? 'Ежедневная модерация' : 'Daily moderation',
        currentLang === 'ru' ? 'Организация мероприятий' : 'Event organization',
        currentLang === 'ru' ? 'Работа с активностью' : 'Activity management',
        currentLang === 'ru' ? 'Развитие сообщества' : 'Community growth',
        currentLang === 'ru' ? 'Отчеты и аналитика' : 'Reports and analytics'
      ],
      tag: currentLang === 'ru' ? 'Сообщество' : 'Community',
    },
    {
      title: currentLang === 'ru' ? 'Модерация Twitch каналов' : 'Twitch Channel Moderation',
      description: currentLang === 'ru'
        ? 'Профессиональная модерация вашего Twitch канала: чат, рейды, коллаборации'
        : 'Professional moderation of your Twitch channel: chat, raids, collaborations',
      price: 'от 10,000 ₽',
      features: [
        currentLang === 'ru' ? 'Модерация чата' : 'Chat moderation',
        currentLang === 'ru' ? 'Управление рейдами' : 'Raid management',
        currentLang === 'ru' ? 'Организация коллабораций' : 'Collaboration organization',
        currentLang === 'ru' ? 'Работа с командой' : 'Team management',
        currentLang === 'ru' ? 'Аналитика и отчеты' : 'Analytics and reports'
      ],
      tag: 'Twitch',
    },
    {
      title: currentLang === 'ru' ? 'Технический консалтинг' : 'Technical Consulting',
      description: currentLang === 'ru'
        ? 'Консультации по техническим вопросам: настройка серверов, ботов, интеграций'
        : 'Technical consultations: server setup, bots, integrations',
      price: 'от 1,500 ₽/2 часа',
      features: [
        currentLang === 'ru' ? 'Технические консультации' : 'Technical consultations',
        currentLang === 'ru' ? 'Настройка серверов' : 'Server setup',
        currentLang === 'ru' ? 'Интеграция сервисов' : 'Service integration',
        currentLang === 'ru' ? 'Оптимизация работы' : 'Performance optimization',
        currentLang === 'ru' ? 'Обучение команды' : 'Team training'
      ],
      tag: currentLang === 'ru' ? 'Консалтинг' : 'Consulting',
    },
    {
      title: currentLang === 'ru' ? 'Настройка игровых серверов' : 'Game Server Setup',
      description: currentLang === 'ru'
        ? 'Профессиональная настройка и оптимизация игровых серверов: Minecraft, CS:GO и другие'
        : 'Professional setup and optimization of game servers: Minecraft, CS:GO and others',
      price: 'от 3,000 ₽',
      features: [
        currentLang === 'ru' ? 'Настройка серверов Minecraft' : 'Minecraft server setup',
        currentLang === 'ru' ? 'Установка и настройка плагинов' : 'Plugin installation and setup',
        currentLang === 'ru' ? 'Оптимизация производительности' : 'Performance optimization',
        currentLang === 'ru' ? 'Настройка защиты' : 'Security setup',
        currentLang === 'ru' ? 'Техническая поддержка' : 'Technical support'
      ],
      tag: currentLang === 'ru' ? 'Игровой сервер' : 'Game',
    },
    {
      title: currentLang === 'ru' ? 'Разработка Telegram ботов' : 'Telegram Bot Development',
      description: currentLang === 'ru'
        ? 'Создание и поддержка Telegram ботов любой сложности'
        : 'Development and support of Telegram bots of any complexity',
      price: 'от 5,000 ₽',
      features: [
        currentLang === 'ru' ? 'Автоматизация процессов' : 'Process automation',
        currentLang === 'ru' ? 'Интеграция с API' : 'API integration',
        currentLang === 'ru' ? 'Уникальный функционал' : 'Unique features',
        currentLang === 'ru' ? 'Поддержка и обновления' : 'Support and updates',
        currentLang === 'ru' ? 'Безопасность' : 'Security'
      ],
      tag: 'Telegram',
    },
    {
      title: currentLang === 'ru' ? 'Организация мероприятий' : 'Event Organization',
      description: currentLang === 'ru'
        ? 'Профессиональная организация онлайн-мероприятий: турниры, конкурсы, стримы'
        : 'Professional organization of online events: tournaments, contests, streams',
      price: 'от 8,000 ₽',
      features: [
        currentLang === 'ru' ? 'Планирование и подготовка' : 'Planning and preparation',
        currentLang === 'ru' ? 'Техническая поддержка' : 'Technical support',
        currentLang === 'ru' ? 'Модерация и управление' : 'Moderation and management',
        currentLang === 'ru' ? 'Аналитика и отчеты' : 'Analytics and reports',
        currentLang === 'ru' ? 'Помощь в продвижении' : 'Promotion assistance'
      ],
      tag: currentLang === 'ru' ? 'Мероприятие' : 'Event',
    }
  ];

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      <ParticlesBackground />
      
      {/* Навигация */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="text-2xl font-bold bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-transparent bg-clip-text"
            >
              <Link href="/">Дерик</Link>
            </motion.div>
            <div className="flex items-center gap-8">
              {/* Десктопное меню */}
              <div className="hidden md:flex items-center gap-8">
                <Link href="/" className="text-white/80 hover:text-white transition-colors">
                  {currentLang === 'ru' ? 'Главная' : 'Home'}
                </Link>
                <Link href="/services" className="text-white hover:text-white transition-colors">
                  {currentLang === 'ru' ? 'Услуги' : 'Services'}
                </Link>
                <motion.a
                  href="https://www.donationalerts.com/r/mderick"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg text-white font-medium hover:from-purple-700 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-purple-500/25"
                >
                  {currentLang === 'ru' ? 'Поддержать' : 'Donate'}
                </motion.a>
              </div>

              {/* Кнопка мобильного меню */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-white/80 hover:text-white transition-colors"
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

              <LanguageSwitcher currentLang={currentLang} onLanguageChange={setCurrentLang} />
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
              <Link href="/" className="block text-white/80 hover:text-white transition-colors py-2">
                {currentLang === 'ru' ? 'Главная' : 'Home'}
              </Link>
              <Link href="/services" className="block text-white hover:text-white transition-colors py-2">
                {currentLang === 'ru' ? 'Услуги' : 'Services'}
              </Link>
              <motion.a
                href="https://www.donationalerts.com/r/mderick"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="block px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg text-white font-medium hover:from-purple-700 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-purple-500/25 text-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {currentLang === 'ru' ? 'Поддержать' : 'Donate'}
              </motion.a>
            </div>
          </motion.div>
        </div>
      </nav>

      {/* Основной контент */}
      <main className="container mx-auto px-4 pt-32 pb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-12 bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 text-transparent bg-clip-text animate-gradient-x">
          {currentLang === 'ru' ? 'Мои услуги' : 'My Services'}
        </h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 border-2 border-transparent hover:border-pink-400/60 rounded-2xl p-8 shadow-xl flex flex-col gap-4 transition-all duration-300 hover:scale-105 relative"
            >
              {service.isNew && (
                <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-gradient-to-r from-pink-500 via-yellow-400 to-green-400 text-white text-xs font-bold shadow-lg animate-pulse z-10 select-none">
                  {currentLang === 'ru' ? 'Новое!' : 'New!'}
                </span>
              )}
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl">{service.emoji}</span>
                <span className="text-xl font-bold text-white">{service.title}</span>
              </div>
              <div className="text-white/80 mb-2">{service.description}</div>
              <ul className="mb-2 space-y-1">
                {service.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm text-white/90">
                    <span className="text-green-400">✔️</span> {f}
                  </li>
                ))}
              </ul>
              <div className="text-lg font-bold text-pink-400 mb-2">{service.price}</div>
              <button
                type="button"
                aria-label={currentLang === 'ru' ? `Обсудить или заказать в Telegram с пометкой ${service.tag}` : `Discuss or order in Telegram with tag ${service.tag}`}
                className="mt-auto px-5 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold shadow-lg hover:scale-105 transition-all duration-300 text-center focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2"
                onClick={() => { setIsModalOpen(true); setModalTag(service.tag); setIsMobileMenuOpen(false); }}
                tabIndex={0}
                onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { setIsModalOpen(true); setModalTag(service.tag); setIsMobileMenuOpen(false); } }}
              >
                {currentLang === 'ru' ? 'Обсудить/Заказать' : 'Discuss/Order'}
              </button>
            </motion.div>
          ))}
        </div>
        {/* Секция доверия */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 my-16">
          {[
            {
              icon: <FaStar className="text-yellow-400 text-3xl" />,
              title: currentLang === 'ru' ? '10+ лет опыта' : '10+ years experience',
              desc: currentLang === 'ru' ? 'в IT и комьюнити' : 'in IT & community',
            },
            {
              icon: <FaHandshake className="text-pink-400 text-3xl" />,
              title: currentLang === 'ru' ? 'Индивидуальный подход' : 'Personal approach',
              desc: currentLang === 'ru' ? 'к каждому проекту' : 'for every project',
            },
            {
              icon: <FaLock className="text-purple-400 text-3xl" />,
              title: currentLang === 'ru' ? 'Гарантия результата' : 'Result guarantee',
              desc: currentLang === 'ru' ? 'и прозрачность' : 'and transparency',
            },
            {
              icon: <FaComments className="text-blue-400 text-3xl" />,
              title: currentLang === 'ru' ? 'Поддержка 24/7' : '24/7 support',
              desc: currentLang === 'ru' ? 'быстро и по делу' : 'fast and to the point',
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white/10 rounded-2xl p-6 flex flex-col items-center border border-white/10 shadow-lg hover:shadow-pink-400/20 hover:scale-105 transition-all duration-300 group"
            >
              <div className="mb-3 group-hover:scale-110 transition-transform">{item.icon}</div>
              <div className="font-bold text-lg text-white mb-1 text-center">{item.title}</div>
              <div className="text-white/80 text-center text-sm">{item.desc}</div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center space-y-4">
          <p className="text-white/60">
            {currentLang === 'ru' ? '© 2025 Дерик. Все права защищены.' : '© 2025 Derick. All rights reserved.'}
          </p>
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
            {currentLang === 'ru' ? 'Условия работы' : 'Terms of Service'}
          </a>
        </div>
      </footer>

      {/* Модальное окно */}
      {isModalOpen && (
        <div
          ref={modalRef}
          onClick={handleBackdropClick}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in"
          aria-modal="true"
          role="dialog"
          tabIndex={-1}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-[#181a20] rounded-2xl p-8 max-w-sm w-full shadow-2xl border border-pink-400/30 relative flex flex-col items-center"
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setIsModalOpen(false)}
              aria-label="Закрыть модальное окно"
              className="absolute top-4 right-4 text-white/60 hover:text-white text-2xl focus:outline-none"
              tabIndex={0}
              onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') setIsModalOpen(false); }}
            >
              <FaTimes />
            </button>
            <FaTelegramPlane className="text-5xl text-blue-400 mb-4 animate-bounce" />
            <div className="text-white text-lg font-bold mb-2 text-center">
              {currentLang === 'ru'
                ? `Пишите с пометкой '${modalTag ?? ''}'`
                : `Message with tag '${modalTag ?? ''}'`}
            </div>
            <a
              href={`https://t.me/deryack?text=${encodeURIComponent(currentLang === 'ru' ? `Здравствуйте! Хочу обсудить: ${modalTag ?? ''}` : `Hello! I want to discuss: ${modalTag ?? ''}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 mt-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl text-white font-bold shadow-lg hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
              aria-label="Открыть Telegram"
            >
              <FaTelegramPlane className="text-2xl" />
              Telegram
            </a>
            <div className="text-white/60 text-xs mt-4 text-center select-all break-all">
              {currentLang === 'ru'
                ? `Если сообщение не подставилось — скопируйте и вставьте:`
                : `If the message did not appear — copy and paste:`}
              <div className="mt-1 bg-white/10 rounded px-2 py-1 text-white select-all flex items-center justify-center gap-2">
                <span>
                  {currentLang === 'ru'
                    ? `Здравствуйте! Хочу обсудить: ${modalTag ?? ''}`
                    : `Hello! I want to discuss: ${modalTag ?? ''}`}
                </span>
                <button
                  type="button"
                  aria-label={currentLang === 'ru' ? 'Скопировать' : 'Copy'}
                  className="ml-2 p-1 rounded hover:bg-white/20 transition-colors focus:outline-none"
                  onClick={async () => {
                    await navigator.clipboard.writeText(
                      currentLang === 'ru'
                        ? `Здравствуйте! Хочу обсудить: ${modalTag ?? ''}`
                        : `Hello! I want to discuss: ${modalTag ?? ''}`
                    );
                    setCopySuccess(true);
                    setTimeout(() => setCopySuccess(false), 1500);
                  }}
                >
                  {copySuccess ? <FaCheck className="text-green-400 animate-pulse" /> : <FaCopy />}
                </button>
              </div>
              {copySuccess && (
                <div className="mt-2 text-green-400 text-xs animate-fade-in">
                  {currentLang === 'ru' ? 'Скопировано!' : 'Copied!'}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
} 