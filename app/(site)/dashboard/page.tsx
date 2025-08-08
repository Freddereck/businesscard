"use client";
import React, { useEffect, useState } from "react";
import { FaUser, FaChartBar, FaWallet, FaArrowUp, FaArrowDown, FaMedal, FaMicrophone, FaCommentDots, FaTrophy, FaPiggyBank, FaStar, FaCrown, FaThumbsUp, FaHeart, FaGavel, FaBan, FaVolumeMute, FaSignOutAlt } from "react-icons/fa";
import Image from "next/image";
import { useSession, signIn, signOut } from "next-auth/react";
import Link from "next/link";
import toast from "react-hot-toast";
import useSWR from 'swr';

// Константы для расчета уровня
const BASE_XP = 100;
const LEVEL_MULTIPLIER = 3;

// Функция для расчета опыта, нужного для следующего уровня
function getNextLevelXp(level: number) {
  return Math.floor(BASE_XP * Math.pow(LEVEL_MULTIPLIER, level));
}

interface DiscordRole {
  name: string;
  color: string;
}

interface Transaction {
  timestamp: string;
  action: string;
  amount: number;
  details?: string; // Описание или детали транзакции
}

interface Profile {
  balance?: number;
  roles?: string[];
  activity?: unknown; // Было any
  voice?: {
    all_time?: number;
    weekly?: number;
    monthly?: number;
  };
  messages?: {
    all_time?: number;
    weekly?: number;
    monthly?: number;
  };
  bank?: {
    deposit?: number;
  };
  days_on_server?: number;
  achievements?: string[] | Record<string, unknown>;
  activity_percent?: number;
  transactions?: Transaction[];
  profile_settings?: {
    status?: string;
  };
  level?: {
    current: number;
    xp: number;
  };
  reputation?: {
    points: number;
  };
  discord_roles?: DiscordRole[];
  // ... другие поля
}

// Функция для правильного склонения слова "день"
function pluralizeDays(n: number) {
  if (n % 10 === 1 && n % 100 !== 11) return `${n} день`;
  if ([2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100)) return `${n} дня`;
  return `${n} дней`;
}

// Функция для форматирования времени в днях и часах
function formatVoiceTime(seconds?: number) {
  if (!seconds || isNaN(seconds)) return '-';
  const days = Math.floor(seconds / (24 * 3600));
  const hours = Math.floor((seconds % (24 * 3600)) / 3600);
  if (days > 0) return `${pluralizeDays(days)} ${hours > 0 ? hours + ' ч.' : ''}`;
  if (hours > 0) return `${hours} ч.`;
  return '<1 ч.';
}

// Список серверов (пока только один)
const servers = [
  { id: process.env.NEXT_PUBLIC_DEFAULT_GUILD_ID || '000000000000000000', name: process.env.NEXT_PUBLIC_DEFAULT_GUILD_NAME || 'Server' },
];

// Тип для наказания
interface Punishment {
  _id?: string;
  type?: string;
  active?: boolean;
  remove_reason?: string;
  unban_reason?: string;
  unmuted_reason?: string;
  reason?: string;
  user_name?: string;
  user_id?: string;
  moderator_name?: string;
  moderator_id?: string;
  created_at?: string;
  // Добавьте другие поля, если они есть
}

// Функция для красивого статуса наказания
function getPunishmentStatus(p: Punishment) {
  if (p.active !== false) {
    return { text: "Активно", border: "border-red-500", badge: "bg-red-500 text-white" };
  }
  // Если причина снятия содержит 'Автоматическое снятие варна' — статус 'Истёк срок'
  const autoExpire = (p.remove_reason && /автоматическое снятие варна/i.test(p.remove_reason)) ||
                     (p.unban_reason && /автоматическое снятие варна/i.test(p.unban_reason)) ||
                     (p.unmuted_reason && /автоматическое снятие варна/i.test(p.unmuted_reason));
  if (autoExpire) {
    return { text: "Истёк срок", border: "border-blue-500", badge: "bg-blue-500 text-white" };
  }
  if (p.remove_reason && /автоматически|auto/i.test(p.remove_reason)) {
    return { text: "Снято автоматически", border: "border-blue-500", badge: "bg-blue-500 text-white" };
  }
  if (p.remove_reason || p.unban_reason || p.unmuted_reason) {
    return { text: "Снято по причине", border: "border-yellow-400", badge: "bg-yellow-400 text-black" };
  }
  return { text: "Снято", border: "border-waterloo", badge: "bg-waterloo text-black" };
}

// Функция для получения данных профиля
const fetchProfile = async (args: [string, string]): Promise<Profile> => {
  const [userId, serverId] = args;
  const res = await fetch(`/api/user/${userId}?server=${serverId}`);
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.error || "Профиль не найден");
  }
  return res.json();
};

interface PunishmentsResponse {
  punishments: Punishment[];
  pages: number;
  total: number;
}

// Функция для получения наказаний
const fetchPunishments = async (args: [string, string, number, string]): Promise<PunishmentsResponse> => {
  const [userId, tab, page, type] = args;
  const url = `/api/user/punishments?limit=5&page=${page}${tab === 'my' ? `&user_id=${userId}` : ''}&type=${type}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Ошибка загрузки наказаний');
  return res.json();
};

export default function Dashboard() {
  const { data: session, status } = useSession();
  const [selectedServer, setSelectedServer] = useState(servers[0].id);
  const [punishTab, setPunishTab] = useState<'my' | 'all'>('my');
  const [punishType, setPunishType] = useState<'all' | 'warns' | 'bans' | 'mutes'>('all');
  const [punishPage, setPunishPage] = useState(1);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const itemsPerPage = 10;

  const user = session?.user as { id?: string; name?: string | null; email?: string | null; image?: string | null } | undefined;

  // Используем SWR для кэширования данных профиля
  const { data: profile, error: profileError, isLoading: loadingProfile } = useSWR<Profile>(
    user?.id ? [user.id, selectedServer] : null,
    fetchProfile,
    {
      revalidateOnFocus: false,
      dedupingInterval: 10000,
      shouldRetryOnError: false
    }
  );

  // Для истории наказаний используем SWR
  const { data: punishmentsData, isLoading: loadingPunishments } = useSWR<PunishmentsResponse>(
    user?.id ? [user.id, punishTab, punishPage, punishType] : null,
    fetchPunishments,
    {
      revalidateOnFocus: false,
      dedupingInterval: 5000,
    }
  );

  // Обновляем транзакции при изменении профиля
  useEffect(() => {
    if (profile?.transactions && Array.isArray(profile.transactions)) {
      const sortedTransactions = [...profile.transactions].sort((a, b) => 
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      );
      setTransactions(sortedTransactions);
      setTotalPages(Math.ceil(sortedTransactions.length / itemsPerPage));
    }
  }, [profile]);

  const handleSignOut = async () => {
    try {
      await signOut({ redirect: false });
      toast.success("Вы успешно вышли из системы");
    } catch (signOutError) {
      console.error("Ошибка при выходе:", signOutError);
      toast.error("Ошибка при выходе из системы");
    }
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#181a20]">
        <div className="text-white text-xl">Проверка авторизации...</div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#181a20] p-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-6 text-center">Добро пожаловать в личный кабинет</h1>
        <p className="text-waterloo mb-8 text-center max-w-md px-4">
          Для доступа к личному кабинету необходимо войти через Discord
        </p>
        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md px-4">
          <button
            onClick={() => signIn("discord")}
            className="w-full sm:flex-1 bg-[#5865F2] text-white px-4 py-3 rounded-lg text-base sm:text-lg font-semibold hover:bg-[#4752C4] transition flex items-center justify-center gap-2"
          >
            <FaUser className="w-5 h-5" /> Войти через Discord
          </button>
          <Link 
            href="/"
            className="w-full sm:flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-3 rounded-lg text-base sm:text-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition flex items-center justify-center gap-2"
          >
            <FaSignOutAlt className="w-5 h-5" /> Вернуться на главную
          </Link>
        </div>
      </div>
    );
  }

  if (profileError) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#181a20] text-center p-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-6">Профиль не найден</h1>
        <p className="text-waterloo mb-4 max-w-md px-4">
          Возможно, вы ещё не зарегистрированы в системе.<br />
          Чтобы создать профиль, <b>зайдите на наш Discord сервер</b>:
        </p>
        <a 
          href="https://discord.gg/velya" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-full max-w-md mx-4 bg-[#5865F2] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#4752C4] transition mb-4 flex items-center justify-center gap-2"
        >
          Присоединиться к серверу Discord
        </a>
        <p className="text-waterloo text-sm">
          После входа на сервер обновите страницу
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-br from-[#181a20] via-[#23272a] to-[#181a20]">
      {/* Боковое меню */}
      <aside className="w-full md:w-64 bg-[#23272a] p-4 md:p-6 flex flex-col gap-4 md:gap-6 border-b md:border-b-0 md:border-r border-strokedark shadow-2xl">
        <div className="flex items-center justify-between md:justify-start gap-4">
          <div className="text-xl md:text-2xl font-bold text-white">Личный кабинет</div>
          <button
            onClick={handleSignOut}
            className="md:hidden bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-600 transition flex items-center gap-2"
          >
            <FaSignOutAlt />
            Выйти
          </button>
        </div>

        <div className="flex flex-row md:flex-col gap-2 md:gap-4">
          {/* Кнопка выхода для десктопа */}
          <button
            onClick={handleSignOut}
            className="hidden md:flex bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-600 transition items-center gap-2 w-full justify-center"
          >
            <FaSignOutAlt />
            Выйти
          </button>

          {/* Кнопка Лидерборд */}
          <Link href="/dashboard/leaderboard" className="flex-1 md:w-full">
            <button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold py-2 px-4 rounded-lg shadow-md hover:scale-105 transition flex items-center justify-center gap-2">
              <FaCrown className="w-4 h-4" />
              Лидерборд
            </button>
          </Link>
        </div>

        {/* Выбор сервера */}
        <div className="w-full">
          <label className="text-waterloo text-xs mb-1 block">Сервер</label>
          <select
            value={selectedServer}
            onChange={e => setSelectedServer(e.target.value)}
            className="w-full rounded-lg bg-[#181a20] px-3 py-2 text-sm text-white border border-strokedark"
          >
            {servers.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </div>
      </aside>

      {/* Основная часть */}
      <main className="flex-1 p-4 md:p-8 flex flex-col gap-4 md:gap-8 bg-transparent overflow-x-hidden">
        {loadingProfile ? (
          <div className="flex items-center justify-center h-full">
            <div className="flex items-center gap-3 bg-[#23272a] rounded-lg p-4 shadow-lg">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
              <span className="text-white">Загрузка профиля...</span>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8">
            {/* Профиль */}
            <div className="bg-[#23272a] rounded-2xl p-4 md:p-8 shadow-2xl flex flex-col items-center hover:shadow-[0_0_32px_0_rgba(99,102,241,0.3)] transition-shadow duration-300 w-full border border-white/10">
              {/* Аватар с анимацией и светящейся рамкой */}
              <div className="relative mb-4">
                <Image
                  src={user?.image || "https://randomuser.me/api/portraits/men/32.jpg"}
                  alt="Профиль"
                  width={112}
                  height={112}
                  className="rounded-full border-4 border-primary shadow-lg ring-4 ring-blue-500/40 transition-transform hover:scale-105"
                />
                <span className="absolute bottom-2 right-2 bg-primary rounded-full p-1 shadow-lg animate-pulse"><FaUser className="text-white text-xs" /></span>
              </div>
              <div className="text-lg font-bold text-white mb-1">{user?.name || "Пользователь"}</div>
              <div className="text-waterloo text-sm mb-2">Участник сервера</div>
              {profile && (
                <div className="mt-4 w-full text-left text-white text-sm space-y-1">
                  <div><b>Баланс:</b> <span className="text-green-400 font-bold flex items-center gap-1"><FaWallet className="inline-block" />{profile.balance ?? 0} Шардов</span></div>
                  {/* Плашка VIP/Support */}
                  {Array.isArray(profile.roles) && profile.roles.some((r: string) => r.toLowerCase().includes('vip') || r.toLowerCase().includes('support')) && (
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-yellow-400 to-pink-500 text-black font-bold shadow-md mb-1 animate-pulse">
                      <FaCrown className="text-yellow-700" />
                      {profile.roles.find(r => r.toLowerCase().includes('vip')) ? 'VIP' : 'Support'}
                    </div>
                  )}
                  {/* Красивый вывод ролей с сервера Discord с цветом */}
                  {Array.isArray(profile.discord_roles) && profile.discord_roles.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      <b className="w-full text-waterloo">Роли Discord:</b>
                      {profile.discord_roles.map((role: DiscordRole, i: number) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold shadow transition cursor-pointer"
                          style={{ background: role.color, color: '#fff', border: '1px solid #222', filter: 'brightness(1.1)' }}
                          title={`Роль: ${role.name}`}
                        >
                          #{role.name}
                        </span>
                      ))}
                    </div>
                  )}
                  {/* Репутация */}
                  {profile.reputation && (
                    <div className="flex items-center gap-2"><b>Репутация:</b> <span className="text-blue-400 font-bold flex items-center gap-1"><FaThumbsUp className="text-green-400" /> {profile.reputation.points ?? 0}</span></div>
                  )}
                  {/* О себе (статус) */}
                  {profile.profile_settings?.status && (
                    <div className="flex items-center gap-2 text-waterloo">
                      <span className="font-bold">Статус профиля:</span> {profile.profile_settings.status}
                    </div>
                  )}
                  {/* Достижения с подсказками */}
                  {profile.achievements && (
                    <div className="flex items-center gap-2 flex-wrap"><b>Достижения:</b>
                      {Array.isArray(profile.achievements)
                        ? profile.achievements.map((ach: string, i: number) => (
                          <span key={i} title={`Достижение: ${ach}`} className="inline-flex items-center gap-1 px-2 py-1 rounded bg-yellow-500/20 text-yellow-300 text-xs font-bold shadow hover:bg-yellow-400/40 transition cursor-pointer"><FaMedal className="text-yellow-400" />{ach}</span>
                        ))
                        : typeof profile.achievements === 'object'
                          ? Object.keys(profile.achievements).map((ach: string, i: number) => (
                            <span key={i} title={`Достижение: ${ach}`} className="inline-flex items-center gap-1 px-2 py-1 rounded bg-yellow-500/20 text-yellow-300 text-xs font-bold shadow hover:bg-yellow-400/40 transition cursor-pointer"><FaMedal className="text-yellow-400" />{ach}</span>
                          ))
                          : <span>-</span>
                      }
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Статистика */}
            <div className="bg-[#23272a] rounded-2xl p-4 md:p-8 shadow-2xl hover:shadow-[0_0_32px_0_rgba(99,102,241,0.3)] transition-shadow duration-300 w-full border border-white/10">
              <div className="text-white font-semibold mb-4 flex items-center gap-2 text-base md:text-lg"><FaChartBar className="text-primary" /> Статистика</div>
              {profile && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                  {/* Карточки статистики с улучшенной мобильной версткой */}
                  <div className="bg-white/5 backdrop-blur-md rounded-xl p-4 flex flex-col gap-2 shadow-md border border-white/10 hover:bg-white/10 transition-all duration-300">
                    <h3 className="text-base md:text-lg font-bold text-primary flex items-center gap-2">
                      <FaMicrophone className="transition-transform duration-300 hover:scale-125 hover:text-blue-400" />
                      Голосовой чат
                    </h3>
                    <div className="text-sm">Всего: <span className="font-bold">{formatVoiceTime(profile.voice?.all_time)}</span></div>
                    <div className="text-sm">Неделя: <span className="font-bold">{formatVoiceTime(profile.voice?.weekly)}</span></div>
                    <div className="text-sm">Месяц: <span className="font-bold">{formatVoiceTime(profile.voice?.monthly)}</span></div>
                  </div>
                  {/* Сообщения */}
                  <div className="bg-white/5 backdrop-blur-md rounded-xl p-4 flex flex-col gap-2 shadow-md border border-white/10 hover:bg-white/10 transition-all duration-300">
                    <h3 className="text-base md:text-lg font-bold text-primary flex items-center gap-2">
                      <FaCommentDots className="transition-transform duration-300 hover:scale-125 hover:text-blue-400" />
                      Сообщения
                    </h3>
                    <div className="text-sm">Всего: <span className="font-bold">{profile.messages?.all_time ?? '-'}</span></div>
                    <div className="text-sm">Неделя: <span className="font-bold">{profile.messages?.weekly ?? '-'}</span></div>
                    <div className="text-sm">Месяц: <span className="font-bold">{profile.messages?.monthly ?? '-'}</span></div>
                  </div>
                  {/* Банк */}
                  <div className="bg-white/5 backdrop-blur-md rounded-xl p-4 flex flex-col gap-2 shadow-md border border-white/10 hover:bg-white/10 transition-all duration-300">
                    <h3 className="text-base md:text-lg font-bold text-green-400 flex items-center gap-2">
                      <FaPiggyBank className="transition-transform duration-300 hover:scale-125 hover:text-green-400" />
                      Банк
                    </h3>
                    <div className="text-sm">Баланс: <span className="font-bold">{profile.bank?.deposit ?? '-'}</span></div>
                  </div>
                  {/* Достижения */}
                  <div className="bg-white/5 backdrop-blur-md rounded-xl p-4 flex flex-col gap-2 shadow-md border border-white/10 hover:bg-white/10 transition-all duration-300">
                    <h3 className="text-base md:text-lg font-bold text-yellow-400 flex items-center gap-2">
                      <FaTrophy className="transition-transform duration-300 hover:scale-125 hover:text-yellow-400" />
                      Достижения
                    </h3>
                    <div className="text-sm">
                      {Array.isArray(profile.achievements)
                        ? profile.achievements.join(", ")
                        : typeof profile.achievements === 'object'
                          ? Object.keys(profile.achievements).join(", ")
                          : profile.achievements || "-"}
                    </div>
                  </div>
                </div>
              )}
              <hr className="my-4 border-t border-white/10" />
              {/* Яркий прогресс-бар уровня */}
              <div className="mt-6">
                {profile && profile.level && (
                  <div className="mb-2">
                    <div className="text-white font-bold text-lg">
                      Уровень: {profile.level.current ?? "-"}
                    </div>
                    <div className="text-waterloo text-sm mb-2">
                      Опыт: {profile.level.xp ?? 0} / {getNextLevelXp(profile.level.current)}
                    </div>
                    {/* Яркий прогресс-бар уровня */}
                    <div className="w-full bg-[#23272a] rounded-full h-3 mb-2 overflow-hidden relative">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-700 relative"
                        style={{
                          width: `${Math.min(100, Math.round((profile.level.xp / getNextLevelXp(profile.level.current)) * 100))}%`,
                          boxShadow: '0 0 10px #6366f1, 0 0 20px #a21caf, 0 0 30px #6366f1',
                        }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* История транзакций и наказаний */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8">
          {/* Транзакции */}
          <div className="bg-[#23272a] rounded-2xl p-4 md:p-8 shadow-2xl hover:shadow-[0_0_32px_0_rgba(99,102,241,0.3)] transition-shadow duration-300 border border-white/10">
            <div className="text-white font-semibold mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FaWallet className="text-primary" /> История транзакций
              </div>
              {transactions.length > 0 && (
                <span className="text-sm text-waterloo">Всего: {transactions.length}</span>
              )}
            </div>
            <div className="overflow-x-auto">
              <ul className="flex flex-col gap-2 min-w-[300px]">
                {transactions.length === 0 && <li className="text-waterloo">Нет транзакций</li>}
                {transactions
                  .slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage)
                  .map((tx, idx) => {
                  let icon = <FaArrowDown />;
                  let iconColor = "text-green-400";
                  // Тематические иконки
                  if (tx.action && typeof tx.action === 'string') {
                    if (/кража|украдено/i.test(tx.action)) {
                      icon = <FaHeart className="text-pink-400" />;
                      iconColor = "text-pink-400";
                    } else if (/создание/i.test(tx.action)) {
                      icon = <FaStar className="text-yellow-400" />;
                      iconColor = "text-yellow-400";
                    } else if (/перевод/i.test(tx.action)) {
                      icon = tx.amount > 0 ? <FaArrowDown /> : <FaArrowUp />;
                      iconColor = tx.amount > 0 ? "text-green-400" : "text-red-400";
                    } else if (tx.amount > 0) {
                      icon = <FaWallet className="text-green-400" />;
                      iconColor = "text-green-400";
                    } else if (tx.amount < 0) {
                      icon = <FaArrowUp className="text-red-400" />;
                      iconColor = "text-red-400";
                    }
                  }
                  return (
                    <li key={idx} className={`flex items-center gap-3 text-sm bg-[#181a20] rounded p-2 shadow-md transition-transform hover:scale-[1.02] ${tx.amount > 0 ? 'border-l-4 border-green-400' : 'border-l-4 border-red-400'}`}>
                      <span className={iconColor}>
                        {icon}
                      </span>
                      <div className="flex-1">
                        <b>{tx.action}</b> <span className={tx.amount > 0 ? "text-green-400" : "text-red-400"}>{tx.amount > 0 ? '+' : ''}{tx.amount} монет</span>
                        {tx.details && <div className="text-waterloo text-xs">{tx.details}</div>}
                      </div>
                      <div className="text-waterloo text-xs whitespace-nowrap">{new Date(tx.timestamp).toLocaleString('ru-RU')}</div>
                    </li>
                  );
                })}
              </ul>
            </div>
            {/* Пагинация для транзакций */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-4 mt-6">
                <button
                  onClick={() => setCurrentPage(p => Math.max(0, p - 1))}
                  disabled={currentPage === 0}
                  className={`px-4 py-2 rounded-lg font-bold shadow-md transition-all duration-200 ${
                    currentPage === 0 
                      ? 'bg-[#181a20] text-waterloo cursor-not-allowed opacity-50' 
                      : 'bg-primary text-white hover:bg-primaryho hover:scale-105'
                  }`}
                >
                  Назад
                </button>
                <div className="flex items-center gap-2">
                  <span className="text-waterloo">
                    Страница {currentPage + 1} из {totalPages}
                  </span>
                </div>
                <button
                  onClick={() => setCurrentPage(p => p < totalPages - 1 ? p + 1 : p)}
                  disabled={currentPage >= totalPages - 1}
                  className={`px-4 py-2 rounded-lg font-bold shadow-md transition-all duration-200 ${
                    currentPage >= totalPages - 1
                      ? 'bg-[#181a20] text-waterloo cursor-not-allowed opacity-50' 
                      : 'bg-primary text-white hover:bg-primaryho hover:scale-105'
                  }`}
                >
                  Вперёд
                </button>
              </div>
            )}
          </div>

          {/* Наказания */}
          <div className="bg-[#23272a] rounded-2xl p-4 md:p-8 shadow-2xl hover:shadow-[0_0_32px_0_rgba(99,102,241,0.3)] transition-shadow duration-300 border border-white/10">
            <div className="text-white font-semibold mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FaGavel className="text-primary" /> История наказаний
              </div>
              {punishmentsData?.total && (
                <span className="text-sm text-waterloo">Всего: {punishmentsData.total}</span>
              )}
            </div>

            {/* Вкладки */}
            <div className="flex flex-col gap-4 mb-6">
              <div className="flex gap-2">
                <button
                  onClick={() => { setPunishTab('my'); setPunishPage(1); }}
                  className={`px-4 py-2 rounded-lg font-bold shadow-md transition-all duration-200 ${
                    punishTab === 'my' ? 'bg-primary text-white' : 'bg-[#181a20] text-waterloo hover:bg-primary/30 hover:text-white'
                  }`}
                >
                  Мои наказания
                </button>
                <button
                  onClick={() => { setPunishTab('all'); setPunishPage(1); }}
                  className={`px-4 py-2 rounded-lg font-bold shadow-md transition-all duration-200 ${
                    punishTab === 'all' ? 'bg-primary text-white' : 'bg-[#181a20] text-waterloo hover:bg-primary/30 hover:text-white'
                  }`}
                >
                  Общие наказания
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => { setPunishType('all'); setPunishPage(1); }}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-all duration-200 ${
                    punishType === 'all' ? 'bg-primary text-white' : 'bg-[#181a20] text-waterloo hover:bg-primary/30 hover:text-white'
                  }`}
                >
                  Все
                </button>
                <button
                  onClick={() => { setPunishType('warns'); setPunishPage(1); }}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-all duration-200 ${
                    punishType === 'warns' ? 'bg-yellow-500 text-white' : 'bg-[#181a20] text-waterloo hover:bg-yellow-500/30 hover:text-white'
                  }`}
                >
                  Предупреждения
                </button>
                <button
                  onClick={() => { setPunishType('bans'); setPunishPage(1); }}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-all duration-200 ${
                    punishType === 'bans' ? 'bg-red-500 text-white' : 'bg-[#181a20] text-waterloo hover:bg-red-500/30 hover:text-white'
                  }`}
                >
                  Баны
                </button>
                <button
                  onClick={() => { setPunishType('mutes'); setPunishPage(1); }}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-all duration-200 ${
                    punishType === 'mutes' ? 'bg-blue-500 text-white' : 'bg-[#181a20] text-waterloo hover:bg-blue-500/30 hover:text-white'
                  }`}
                >
                  Муты
                </button>
              </div>
            </div>

            {/* Список наказаний */}
            {loadingPunishments ? (
              <div className="flex items-center justify-center p-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            ) : !punishmentsData?.punishments?.length ? (
              <div className="text-waterloo text-center py-8">Нет наказаний</div>
            ) : (
              <>
                <div className="space-y-2">
                  {punishmentsData.punishments.map((p, idx) => {
                    let icon = <FaGavel className="text-yellow-400" />;
                    let typeLabel = 'Warn';
                    if (p.type === 'bans') { icon = <FaBan className="text-red-500" />; typeLabel = 'Ban'; }
                    if (p.type === 'mutes') { icon = <FaVolumeMute className="text-blue-400" />; typeLabel = 'Mute'; }
                    const status = getPunishmentStatus(p);
                    let reasonText = '';
                    if (status.text === 'Снято по причине') {
                      if (p.type === 'bans' && p.unban_reason) reasonText = p.unban_reason;
                      else if (p.type === 'mutes' && p.unmuted_reason) reasonText = p.unmuted_reason;
                      else if (p.remove_reason) reasonText = p.remove_reason;
                    }
                    return (
                      <div key={p._id || idx} className={`flex items-center gap-3 text-sm bg-[#181a20] rounded p-2 shadow-md transition-transform hover:scale-[1.02] border-l-4 ${status.border}`}>
                        <span>{icon}</span>
                        <div className="flex-1">
                          <b>{typeLabel}</b>: {p.reason || 'Без причины'}
                          <div className="text-waterloo text-xs">Пользователь: {p.user_name || (p.user_id ? String(p.user_id) : '-')}</div>
                          <div className="text-waterloo text-xs">Модератор: {p.moderator_name || (p.moderator_id ? String(p.moderator_id) : '-')}</div>
                          <div className="text-waterloo text-xs">Дата: {p.created_at ? new Date(p.created_at).toLocaleString('ru-RU') : '-'}</div>
                          <span className={`px-2 py-1 rounded ${status.badge} text-xs font-bold mt-1 inline-block`}>
                            {status.text}{status.text === 'Снято по причине' && reasonText ? ': ' + reasonText : ''}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Пагинация */}
                {punishmentsData.pages > 1 && (
                  <div className="flex justify-center gap-4 mt-6">
                    <button
                      onClick={() => setPunishPage(p => Math.max(1, p - 1))}
                      disabled={punishPage === 1}
                      className={`px-4 py-2 rounded-lg font-bold shadow-md transition-all duration-200 ${
                        punishPage === 1 
                          ? 'bg-[#181a20] text-waterloo cursor-not-allowed opacity-50' 
                          : 'bg-primary text-white hover:bg-primaryho hover:scale-105'
                      }`}
                    >
                      Назад
                    </button>
                    <div className="flex items-center gap-2">
                      <span className="text-waterloo">
                        Страница {punishPage} из {punishmentsData.pages}
                      </span>
                    </div>
                    <button
                      onClick={() => setPunishPage(p => p < punishmentsData.pages ? p + 1 : p)}
                      disabled={punishPage >= punishmentsData.pages}
                      className={`px-4 py-2 rounded-lg font-bold shadow-md transition-all duration-200 ${
                        punishPage >= punishmentsData.pages 
                          ? 'bg-[#181a20] text-waterloo cursor-not-allowed opacity-50' 
                          : 'bg-primary text-white hover:bg-primaryho hover:scale-105'
                      }`}
                    >
                      Вперёд
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
} 