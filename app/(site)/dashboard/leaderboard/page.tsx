"use client";
import React, { useEffect, useState } from "react";
import { FaCrown, FaUser, FaCoins, FaMicrophone, FaCommentDots, FaChartBar, FaStar } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

// Интерфейсы для типизации
interface Server {
  id: string;
  name: string;
}

interface Category {
  key: "activity" | "balance" | "voice" | "messages" | "level";
  label: string;
  icon: React.ReactNode;
}

interface Leader {
  id: string;
  name: string | null;
  username?: string;
  avatar_url?: string;
  value: number | string;
}

interface LeaderboardResponse {
  leaders: Leader[];
  hasNextPage: boolean;
}

// Список серверов
const servers: Server[] = [
  { id: process.env.NEXT_PUBLIC_DEFAULT_GUILD_ID || '000000000000000000', name: process.env.NEXT_PUBLIC_DEFAULT_GUILD_NAME || 'Server' },
];

// Категории лидерборда в нужном порядке
const categories: Category[] = [
  { key: "activity", label: "Активность", icon: <FaStar /> },
  { key: "balance", label: "Баланс", icon: <FaCoins /> },
  { key: "voice", label: "Войс активность", icon: <FaMicrophone /> },
  { key: "messages", label: "Сообщения", icon: <FaCommentDots /> },
  { key: "level", label: "Уровень", icon: <FaChartBar /> },
];

export default function Leaderboard() {
  const [selectedServer, setSelectedServer] = useState(servers[0].id);
  const [category, setCategory] = useState(categories[0].key);
  const [leaders, setLeaders] = useState<Leader[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);

  useEffect(() => {
    async function fetchLeaders() {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`/api/leaderboard?server=${selectedServer}&category=${category}&page=${page}`);
        if (!res.ok) throw new Error("Ошибка загрузки лидерборда");
        const data: LeaderboardResponse = await res.json();
        setLeaders(data.leaders);
        setHasNextPage(data.hasNextPage);
      } catch (error) {
        setError("Ошибка загрузки лидерборда");
        console.error("Ошибка при загрузке лидерборда:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchLeaders();
  }, [selectedServer, category, page]);

  // Медали для топ-3
  const getMedal = (idx: number) => {
    if (idx === 0) return <span title="1 место" className="text-yellow-400 text-xl">👑</span>;
    if (idx === 1) return <span title="2 место" className="text-gray-300 text-xl">🥈</span>;
    if (idx === 2) return <span title="3 место" className="text-orange-400 text-xl">🥉</span>;
    return <span className="text-waterloo">{idx + 1}</span>;
  };

  // Названия колонок для каждой категории
  const columnNames = {
    activity: "Счёт",
    balance: "Баланс",
    voice: "Войс (часы)",
    messages: "Сообщения",
    level: "Уровень",
  };

  return (
    <div className="min-h-screen bg-[#181a20] flex flex-col items-center p-8">
      <div className="w-full max-w-3xl bg-[#23272a] rounded-2xl shadow-2xl p-8 mt-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-white flex items-center gap-2"><FaCrown className="text-yellow-400" /> Лидерборд</h1>
          <Link href="/dashboard">
            <button className="bg-primary text-white px-4 py-2 rounded-lg font-semibold hover:bg-primaryho transition">Назад в кабинет</button>
          </Link>
        </div>
        {/* Кнопки категорий */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat.key}
              onClick={() => { setCategory(cat.key); setPage(1); }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold transition shadow-md ${category === cat.key ? 'bg-primary text-white' : 'bg-[#181a20] text-waterloo hover:bg-primary/30 hover:text-white'}`}
            >
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>
        {/* Выбор сервера */}
        <div className="mb-6">
          <label className="text-waterloo text-xs mb-1 block">Сервер</label>
          <select
            value={selectedServer}
            onChange={e => { setSelectedServer(e.target.value); setPage(1); }}
            className="w-full rounded-lg bg-[#181a20] px-3 py-2 text-sm text-white border border-strokedark"
          >
            {servers.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </div>
        {/* Таблица лидерборда */}
        {loading ? (
          <div className="text-white">Загрузка...</div>
        ) : error ? (
          <div className="text-red-500">{error}</div>
        ) : (
          <>
            <table className="w-full text-white mt-4">
              <thead>
                <tr className="text-waterloo text-sm">
                  <th className="py-2">#</th>
                  <th className="py-2 text-left">Пользователь</th>
                  <th className="py-2">{columnNames[category as keyof typeof columnNames]}</th>
                </tr>
              </thead>
              <tbody>
                {leaders.map((user, idx) => {
                  // Глобальный номер пользователя (для всех страниц)
                  const globalIdx = (page - 1) * 10 + idx + 1;
                  // Медали только на первой странице и для топ-3
                  const showMedal = page === 1 && idx < 3;
                  return (
                    <tr
                      key={user.id ? String(user.id) : `row-${globalIdx}`}
                      className={`bg-[#181a20] ${showMedal ? 'font-bold' : ''} rounded-lg`}
                    >
                      <td className="py-2 text-center">
                        {showMedal
                          ? getMedal(idx)
                          : <span className="text-waterloo">{globalIdx}</span>
                        }
                      </td>
                      <td className="py-2 flex items-center gap-2">
                        {user.avatar_url && (
                          <Image 
                            src={user.avatar_url} 
                            alt={`Аватар ${user.username || user.name || user.id}`}
                            width={24}
                            height={24}
                            className="rounded-full"
                          />
                        )}
                        <FaUser className="text-primary" />
                        {user.username || user.name || user.id}
                      </td>
                      <td className="py-2 text-center">{user.value}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {/* Пагинация */}
            <div className="flex justify-center gap-4 mt-6">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className={`px-4 py-2 rounded-lg font-bold shadow-md transition-all duration-200 ${page === 1 ? 'bg-[#181a20] text-waterloo cursor-not-allowed' : 'bg-primary text-white hover:bg-primaryho hover:scale-105'}`}
              >
                Назад
              </button>
              <span className="text-waterloo">Страница {page}</span>
              <button
                onClick={() => setPage(p => hasNextPage ? p + 1 : p)}
                disabled={!hasNextPage}
                className={`px-4 py-2 rounded-lg font-bold shadow-md transition-all duration-200 ${!hasNextPage ? 'bg-[#181a20] text-waterloo cursor-not-allowed' : 'bg-primary text-white hover:bg-primaryho hover:scale-105'}`}
              >
                Вперёд
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
} 