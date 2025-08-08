import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { ObjectId, Db } from "mongodb";

interface Punishment {
  _id: ObjectId;
  type: string;
  user_id: string;
  moderator_id?: string;
  moderator_name?: string;
  user_name?: string;
  created_at: Date;
  reason?: string;
  active?: boolean;
  remove_reason?: string;
  unban_reason?: string;
  unmuted_reason?: string;
}

interface DiscordUserCache {
  user_id: string;
  username: string;
  updated_at: number;
}

// Получить username из кэша или Discord API
async function getCachedDiscordUsername(userId: string, botToken: string, db: Db): Promise<string | null> {
  const cache = await db.collection<DiscordUserCache>("discord_users_cache").findOne({ user_id: String(userId) });
  const now = Date.now();
  if (cache && now - (cache.updated_at || 0) < 24 * 60 * 60 * 1000) {
    return cache.username;
  }
  // Если нет кэша или устарел — запрос к Discord API
  const res = await fetch(`https://discord.com/api/v10/users/${userId}`, {
    headers: { Authorization: `Bot ${botToken}` }
  });
  if (!res.ok) return null;
  const data = await res.json();
  await db.collection<DiscordUserCache>("discord_users_cache").updateOne(
    { user_id: String(userId) },
    { $set: { username: data.username, updated_at: now } },
    { upsert: true }
  );
  return data.username;
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "5"); // Устанавливаем лимит в 5 записей
    const userId = searchParams.get("user_id");
    const type = searchParams.get("type") || "all";

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    // Получаем наказания из коллекций warns, bans, mutes
    const collections = ["warns", "bans", "mutes"];
    const allPunishments: Punishment[] = [];

    for (const col of collections) {
      const query = userId ? { user_id: userId } : {};
      const docs = await db.collection<Punishment>(col)
        .find(query)
        .sort({ created_at: -1 })
        .toArray();

      allPunishments.push(...docs.map(d => ({
        ...d,
        type: col,
        user_id: d.user_id || '',
        created_at: d.created_at || new Date()
      })));
    }

    // Фильтруем по типу если указан
    let punishments = allPunishments;
    if (type !== "all") {
      punishments = punishments.filter(p => p.type === type);
    }

    // Сортируем по дате
    punishments.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

    // Считаем общее количество
    const total = punishments.length;

    // Применяем пагинацию
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedPunishments = punishments.slice(startIndex, endIndex);

    // Получаем имена пользователей
    const botToken = process.env.DISCORD_BOT_TOKEN || '';
    for (const punishment of paginatedPunishments) {
      if (!punishment.user_name) {
        const username = await getCachedDiscordUsername(punishment.user_id, botToken, db);
        if (username) punishment.user_name = username;
      }
      if (punishment.moderator_id && !punishment.moderator_name) {
        const modUsername = await getCachedDiscordUsername(punishment.moderator_id, botToken, db);
        if (modUsername) punishment.moderator_name = modUsername;
      }
    }

    return NextResponse.json({
      punishments: paginatedPunishments,
      pages: Math.ceil(total / limit),
      total,
      currentPage: page,
      limit
    });

  } catch (error) {
    console.error("Error fetching punishments:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
} 