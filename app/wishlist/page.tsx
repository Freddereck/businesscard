'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';

// ====== КОНФИГ ДЛЯ СБОРА ======
const FUND_GOAL = 200000; // Сколько нужно собрать (в рублях)
const FUND_CURRENT = 70000;   // Сколько уже собрано (в рублях)

// Категории подарков с эмодзи
const categories = [
  { key: 'tech', name: 'Техника', color: 'from-blue-500 to-purple-500', emoji: '💻' },
];

// Список подарков с категориями и статусом покупки
const wishlistItems = [
  {
    id: 'mic',
    name: 'Микрофон Elgato Wave 3 (белый)',
    description: '',
    price: '20 000₽',
    image: '/images/wishlist/mic.jpg',
    link: 'https://cdek.shopping/p/6140994/mikrofon-elgato-wave-3-belyi?ysclid=m9ywowabpc760466023',
    category: 'tech',
    bought: false,
  },
  {
    id: 'iphone',
    name: 'iPhone 15 Pro (128 GB, Blue Titanium)',
    description: '',
    price: '90 000₽',
    image: '/images/wishlist/iphone.jpg',
    link: 'https://cdek.shopping/p/2577479/smartfon-apple-iphone-15-pro-128-gb-blue-titanium',
    category: 'tech',
    bought: false,
  },
  {
    id: 'xbox',
    name: 'Джойстик Xbox One Elite Series 2 (белый)',
    description: '',
    price: '20 000₽',
    image: '/images/wishlist/xbox.png',
    link: 'https://www.dns-shop.ru/product/cd536bb84b5bed20/gejmpad-besprovodnojprovodnoj-microsoft-xbox-elite-series-2-core-belyj/',
    category: 'tech',
    bought: false,
  },
];

// Дата дня рождения (замените на свою!)
const BIRTHDAY_DATE = new Date('2025-05-08'); // Формат: ГГГГ-ММ-ДД

function getDaysToBirthday() {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const birthday = new Date(BIRTHDAY_DATE.getFullYear(), BIRTHDAY_DATE.getMonth(), BIRTHDAY_DATE.getDate());
  if (today > birthday) {
    birthday.setFullYear(today.getFullYear() + 1);
  } else {
    birthday.setFullYear(today.getFullYear());
  }
  const diff = birthday.getTime() - today.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export default function WishlistPage() {
  const daysToBirthday = useMemo(() => getDaysToBirthday(), []);
  const [activeCategory, setActiveCategory] = useState('all');
  const [items] = useState(wishlistItems);

  // wishlist доступен только за 3 дня до дня рождения и в сам день рождения
  if (daysToBirthday > 3 || daysToBirthday < 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-black to-purple-900 text-center px-4">
        <h1 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-transparent bg-clip-text">Список желаний пока недоступен</h1>
        <p className="text-gray-300 mb-8">Пожалуйста, зайдите ближе к моему дню рождения!</p>
        <Link href="/" className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg text-white font-medium hover:from-purple-700 hover:to-pink-700 transition-all duration-300">На главную</Link>
      </div>
    );
  }

  // Фильтрация по категории
  const filteredItems = activeCategory === 'all'
    ? items
    : items.filter(item => item.category === activeCategory);

  // Процент сбора
  const percent = Math.min(100, Math.round((FUND_CURRENT / FUND_GOAL) * 100));

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Красивый фон с мягкими светящимися кругами */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-[-10vw] top-[-10vw] w-[40vw] h-[40vw] bg-pink-400 opacity-30 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute right-[-10vw] top-[20vh] w-[30vw] h-[30vw] bg-blue-500 opacity-20 rounded-full blur-2xl animate-pulse-slow" />
        <div className="absolute left-[20vw] bottom-[-10vw] w-[35vw] h-[35vw] bg-yellow-300 opacity-20 rounded-full blur-2xl animate-pulse-slow" />
        <div className="absolute right-[10vw] bottom-[-5vw] w-[25vw] h-[25vw] bg-purple-500 opacity-20 rounded-full blur-2xl animate-pulse-slow" />
      </div>
      <div className="container mx-auto px-4 py-16">
        {/* Блок сбора */}
        <div className="max-w-xl mx-auto mb-10 p-6 rounded-2xl bg-gradient-to-r from-yellow-200/60 via-pink-200/60 to-purple-200/60 shadow-xl border-2 border-yellow-400/30 flex flex-col items-center relative overflow-hidden">
          <div className="absolute left-4 top-4 text-3xl">🖥️</div>
          <div className="absolute right-4 top-4 text-3xl">💸</div>
          <h2 className="text-2xl md:text-3xl font-bold mb-2 bg-gradient-to-r from-yellow-500 via-pink-500 to-purple-500 text-transparent bg-clip-text">Сбор на новый компьютер</h2>
          <div className="text-lg text-gray-800 mb-2 font-semibold">{`Собрано ${FUND_CURRENT.toLocaleString()} из ${FUND_GOAL.toLocaleString()} ₽`}</div>
          <div className="w-full bg-white/40 rounded-full h-4 mb-2 overflow-hidden">
            <div className="h-4 rounded-full bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 transition-all duration-700" style={{ width: `${percent}%` }}></div>
          </div>
          <div className="text-sm text-gray-600 mb-4">{percent}% цели</div>
          <a
            href="https://www.donationalerts.com/r/mderick"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 rounded-lg text-white font-bold text-lg shadow-lg hover:scale-105 transition-transform duration-300 mt-2"
          >
            Подарить деньги 💸
          </a>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-transparent bg-clip-text flex items-center justify-center gap-2">
            <span>🎁</span> Мой список желаний <span>🎈</span>
          </h1>
          <p className="text-gray-300 text-lg">
            Выберите подарок или предложите свою идею! <span className="animate-bounce">🥳</span>
          </p>
        </div>

        {/* Категории */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-5 py-2 rounded-full font-medium transition-all duration-200 flex items-center gap-2 ${activeCategory === 'all' ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' : 'bg-white/10 text-white hover:bg-white/20'}`}
          >
            <span>🌈</span> Все
          </button>
          {categories.map(cat => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-5 py-2 rounded-full font-medium transition-all duration-200 flex items-center gap-2 ${activeCategory === cat.key ? `bg-gradient-to-r ${cat.color} text-white` : 'bg-white/10 text-white hover:bg-white/20'}`}
            >
              <span>{cat.emoji}</span> {cat.name}
            </button>
          ))}
        </div>

        {/* Список подарков */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => {
            const cat = categories.find(c => c.key === item.category);
            return (
              <div
                key={item.id}
                className={`relative bg-black/60 backdrop-blur-lg rounded-2xl overflow-hidden hover:scale-105 transition-all duration-300 border-4 ${cat ? `border-transparent bg-clip-padding` : ''} shadow-xl group`}
              >
                {/* Подарочная лента */}
                <div className="absolute left-0 top-0 w-full h-8 flex items-center justify-center z-10 pointer-events-none">
                  <div className={`w-40 h-8 bg-gradient-to-r ${cat?.color || 'from-purple-500 to-pink-500'} text-white text-center font-bold rounded-b-2xl shadow-lg flex items-center justify-center gap-2 mx-auto animate-pulse-slow`}>🎀 {cat?.name}</div>
                </div>
                <div className="relative h-48">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover rounded-t-2xl"
                  />
                </div>
                <div className="p-6 pt-10">
                  <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">{item.name}</h3>
                  <p className="text-gray-300 mb-4 min-h-[40px]">{item.description}</p>
                  <div className="flex justify-between items-center gap-2">
                    <span className="text-purple-400 font-bold text-lg">{item.price}</span>
                    {item.category !== 'money' && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg text-white font-medium hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
                      >
                        Купить
                      </a>
                    )}
                    {item.category === 'money' && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-gradient-to-r from-yellow-400 to-pink-500 rounded-lg text-white font-medium hover:from-yellow-500 hover:to-pink-600 transition-all duration-300"
                      >
                        Подарить
                      </a>
                    )}
                  </div>
                </div>
                {/* Подарочная коробка в углу */}
                <div className="absolute right-4 bottom-4 text-3xl opacity-60 group-hover:scale-125 transition-transform duration-300">🎁</div>
              </div>
            );
          })}
        </div>

        {/* Блок идей и предложений */}
        <div className="mt-16 max-w-2xl mx-auto bg-white/10 rounded-2xl p-8 text-center border border-white/10 shadow-lg">
          <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-pink-400 text-transparent bg-clip-text flex items-center justify-center gap-2">💡 Идеи и предложения</h2>
          <p className="text-gray-200 mb-4">Есть идея для подарка или хочешь сделать сюрприз? Напиши мне в Telegram или предложи свою идею!</p>
          <Link
            href="https://t.me/deryack"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 bg-gradient-to-r from-blue-500 to-pink-500 rounded-lg text-white font-medium hover:from-blue-600 hover:to-pink-600 transition-all duration-300"
          >
            Предложить идею в Telegram
          </Link>
        </div>
      </div>
      {/* Анимация для мягких светящихся кругов */}
      <style jsx global>{`
        .animate-pulse-slow {
          animation: pulseGlow 6s ease-in-out infinite alternate;
        }
        @keyframes pulseGlow {
          0% { opacity: 0.2; }
          100% { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
} 