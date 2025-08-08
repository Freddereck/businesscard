import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { Db, Sort, Document } from "mongodb";

const ITEMS_PER_PAGE = 10;

// Интерфейсы для типизации
interface DiscordUser {
  username: string;
  avatar_url: string | null;
}

interface Leader {
  id: string | null;
  name: string | null;
  username?: string;
  avatar_url?: string;
  value: number | string;
}

interface MongoUser extends Document {
  _id?: string;
  user_id?: string;
  name?: string;
  username?: string;
  voice?: {
    all_time?: number;
  };
  messages?: {
    all_time?: number;
  };
  level?: {
    current: number;
    xp: number;
  };
  balance?: number;
  activityScore?: number;
}

// Функция для получения данных пользователя из Discord API
async function getDiscordUser(userId: string, botToken: string) {
  try {
    const res = await fetch(`https://discord.com/api/v10/users/${userId}`, {
      headers: { Authorization: `Bot ${botToken}` }
    });
    if (!res.ok) return null;
    const data = await res.json();
    return {
      username: data.username,
      avatar_url: data.avatar
        ? `https://cdn.discordapp.com/avatars/${userId}/${data.avatar}.png`
        : null
    };
  } catch {
    return null;
  }
}

async function getCachedDiscordUser(userId: string, botToken: string, db: Db): Promise<DiscordUser | null> {
  const cache = await db.collection("discord_users_cache").findOne({ user_id: userId });
  const now = Date.now();
  // Если есть кэш и он свежий (например, не старше 1 дня)
  if (cache && now - cache.updated_at < 24 * 60 * 60 * 1000) {
    return { username: cache.username, avatar_url: cache.avatar_url };
  }
  // Если нет кэша или он устарел — делаем запрос к Discord API
  const discordData = await getDiscordUser(userId, botToken);
  if (discordData) {
    await db.collection("discord_users_cache").updateOne(
      { user_id: userId },
      { $set: { username: discordData.username, avatar_url: discordData.avatar_url, updated_at: now } },
      { upsert: true }
    );
    return discordData;
  }
  return null;
}

export async function GET(request: NextRequest) {
  const client = await clientPromise;
  const searchParams = request.nextUrl.searchParams;
  const server = searchParams.get("server");
  const category = searchParams.get("category") || "activity";
  const page = parseInt(searchParams.get("page") || "1");

  // Получаем имя базы в зависимости от выбранного сервера
  // Выбор БД по серверу через карту из env (JSON), напр.: {"541863285562277898":"velya"}
  let dbName = process.env.MONGODB_DB;
  try {
    if (server && process.env.MONGODB_DB_MAP) {
      const map = JSON.parse(process.env.MONGODB_DB_MAP) as Record<string, string>;
      const key = String(server).toLowerCase();
      const matched = Object.entries(map).find(([k]) => String(k).toLowerCase() === key);
      if (matched && matched[1]) {
        dbName = matched[1];
      }
    }
  } catch {
    // некорректный JSON в MONGODB_DB_MAP — игнорируем и используем дефолт
  }
  const db = client.db(dbName);

  // Категории и их сортировка/значение
  const sortMap = {
    activity: null, // особая обработка ниже
    balance: { field: "balance", sort: { balance: -1 } },
    voice: { field: "voice.all_time", sort: { "voice.all_time": -1 } },
    messages: { field: "messages.all_time", sort: { "messages.all_time": -1 } },
    level: { field: "level.current", sort: { "level.current": -1, "level.xp": -1 } },
  };

  let leaders: Leader[] = [];
  let hasNextPage = false;

  if (category === "activity") {
    // Смешанный рейтинг: 40% войс (часы), 40% сообщения, 20% уровень
    const pipeline = [
      { $addFields: {
        activityScore: {
          $add: [
            { $multiply: [ { $ifNull: ["$voice.all_time", 0] }, 0.4 ] },
            { $multiply: [ { $ifNull: ["$messages.all_time", 0] }, 0.4 ] },
            { $multiply: [ { $ifNull: ["$level.current", 0] }, 0.2 ] },
          ]
        }
      }},
      { $sort: { activityScore: -1 } },
      { $skip: (page - 1) * ITEMS_PER_PAGE },
      { $limit: ITEMS_PER_PAGE + 1 },
      { $project: {
        user_id: 1,
        name: 1,
        activityScore: 1,
      }}
    ];
    const users = await db.collection<MongoUser>("users").aggregate(pipeline).toArray();
    hasNextPage = users.length > ITEMS_PER_PAGE;
    leaders = users.slice(0, ITEMS_PER_PAGE).map(u => ({
      id: u.user_id ? String(u.user_id) : (u._id ? String(u._id) : null),
      name: u.name || u.username || null,
      value: Math.round(u.activityScore || 0),
    }));
  } else if (sortMap[category as keyof typeof sortMap]) {
    const { field, sort } = sortMap[category as keyof typeof sortMap]!;
    const users = await db.collection<MongoUser>("users")
      .find({})
      .sort(sort as Sort)
      .skip((page - 1) * ITEMS_PER_PAGE)
      .limit(ITEMS_PER_PAGE + 1)
      .toArray();
    hasNextPage = users.length > ITEMS_PER_PAGE;
    leaders = users.slice(0, ITEMS_PER_PAGE).map(u => {
      let value;
      if (field === "voice.all_time") {
        value = u.voice?.all_time ? (u.voice.all_time / 3600).toFixed(1) : 0;
      } else if (field.includes(".")) {
        const [main, sub] = field.split(".");
        value = u[main]?.[sub] ?? 0;
      } else {
        value = u[field] ?? 0;
      }
      return {
        id: u.user_id ? String(u.user_id) : (u._id ? String(u._id) : null),
        name: u.name || u.username || null,
        value,
      };
    });
    if (category === "messages" || category === "balance") {
      leaders = leaders.map(l => ({ ...l, value: Number(l.value).toLocaleString("ru-RU") }));
    }
  } else if (category === "level") {
    const users = await db.collection<MongoUser>("users")
      .find({})
      .sort({ "level.current": -1, "level.xp": -1 })
      .skip((page - 1) * ITEMS_PER_PAGE)
      .limit(ITEMS_PER_PAGE + 1)
      .toArray();
    hasNextPage = users.length > ITEMS_PER_PAGE;
    leaders = users.slice(0, ITEMS_PER_PAGE).map(u => ({
      id: u.user_id ? String(u.user_id) : (u._id ? String(u._id) : null),
      name: u.name || u.username || null,
      value: u.level ? `${u.level.current} (${u.level.xp})` : "-",
    }));
  }

  // Получаем username и avatar_url из Discord API для первых 5 пользователей
  const botToken = process.env.DISCORD_BOT_TOKEN;
  if (botToken && page === 1) {
    // Только на первой странице — для первых 5
    const discordDataArr = await Promise.all(
      leaders.slice(0, 5).map(user => user.id ? getCachedDiscordUser(user.id, botToken, db) : null)
    );
    for (let i = 0; i < discordDataArr.length; i++) {
      const discordData = discordDataArr[i];
      const leader = leaders[i];
      if (discordData && leader && typeof discordData === 'object') {
        if ('username' in discordData && discordData.username) {
          leader.username = discordData.username;
        }
        if ('avatar_url' in discordData && discordData.avatar_url) {
          leader.avatar_url = discordData.avatar_url;
        }
      }
    }
  } else if (botToken) {
    // На других страницах — только username (без аватарки)
    const restDiscordDataArr = await Promise.all(
      leaders.map(user => user.id ? getCachedDiscordUser(user.id, botToken, db) : null)
    );
    for (let i = 0; i < restDiscordDataArr.length; i++) {
      const discordData = restDiscordDataArr[i];
      const leader = leaders[i];
      if (discordData && leader && typeof discordData === 'object') {
        if ('username' in discordData && discordData.username) {
          leader.username = discordData.username;
        }
      }
    }
  }

  return NextResponse.json({ leaders, hasNextPage });
} 