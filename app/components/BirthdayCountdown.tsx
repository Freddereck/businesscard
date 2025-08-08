import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

// Интерфейс для времени
interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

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

export default function BirthdayCountdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [showTimer, setShowTimer] = useState(false);
  const [isBirthday, setIsBirthday] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const daysToBirthday = getDaysToBirthday();
      setShowTimer(daysToBirthday <= 3 && daysToBirthday >= 0);
      setIsBirthday(daysToBirthday === 0);
      setShowConfetti(daysToBirthday === 0);

      const difference = BIRTHDAY_DATE.getTime() - now.getTime();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  // Показываем конфетти только один раз при заходе на сайт
  useEffect(() => {
    if (isBirthday && showConfetti) {
      const timeout = setTimeout(() => setShowConfetti(false), 2500);
      return () => clearTimeout(timeout);
    }
  }, [isBirthday, showConfetti]);

  if (!showTimer && !isBirthday) return null;

  if (isBirthday) {
    return (
      <div className="relative z-50">
        {showConfetti && (
          <div className="fixed left-0 top-0 w-full h-0 pointer-events-none flex justify-center z-[1000]">
            <div className="confetti-firework">
              <span>🎉</span>
              <span>✨</span>
              <span>🎊</span>
              <span>🥳</span>
              <span>🎈</span>
            </div>
            <style jsx>{`
              .confetti-firework {
                display: flex;
                gap: 24px;
                font-size: 2.5rem;
                animation: confetti-fall 2.2s cubic-bezier(0.23, 1, 0.32, 1);
              }
              @keyframes confetti-fall {
                0% { transform: translateY(-80px) scale(0.7) rotate(-10deg); opacity: 0; }
                20% { opacity: 1; }
                80% { opacity: 1; }
                100% { transform: translateY(120px) scale(1) rotate(10deg); opacity: 0; }
              }
            `}</style>
          </div>
        )}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="text-center py-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-transparent bg-clip-text animate-pulse">
            🎉 Сегодня мой день рождения! 🎉
          </h2>
          <p className="text-lg text-white mb-8 animate-fade-in">
            Спасибо, что зашли! Мне очень приятно 😊
          </p>
          <Link 
            href="/wishlist"
            className="inline-block px-8 py-4 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 rounded-lg text-white font-bold text-xl shadow-lg hover:scale-105 transition-transform duration-300"
          >
            Сделать подарок 🎁
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="text-center py-8">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold mb-6 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-transparent bg-clip-text"
      >
        До моего дня рождения осталось:
      </motion.h2>
      <div className="flex justify-center gap-4 mb-8">
        {Object.entries(timeLeft).map(([key, value]) => (
          <motion.div
            key={key}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="bg-black/50 backdrop-blur-lg rounded-lg p-4 min-w-[100px]"
          >
            <div className="text-4xl font-bold text-white">{value}</div>
            <div className="text-sm text-gray-300">
              {key === 'days' ? 'дней' : 
               key === 'hours' ? 'часов' : 
               key === 'minutes' ? 'минут' : 'секунд'}
            </div>
          </motion.div>
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Link 
          href="/wishlist"
          className="inline-block px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg text-white font-medium hover:from-purple-700 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-purple-500/25"
        >
          Сделать подарок 🎁
        </Link>
      </motion.div>
    </div>
  );
} 