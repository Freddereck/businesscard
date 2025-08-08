import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { Long } from "bson";

// Указываем Next.js, что этот роут должен быть динамическим
export const dynamic = 'force-dynamic';

// Функция для получения ролей пользователя с сервера Discord (с цветом)
async function getUserRolesFromDiscord(guildId: string, userId: string, botToken: string) {
  // Получаем участника сервера (его роли)
  const memberRes = await fetch(`https://discord.com/api/v10/guilds/${guildId}/members/${userId}`, {
    headers: { Authorization: `Bot ${botToken}` }
  });
  if (!memberRes.ok) return [];
  const memberData = await memberRes.json();
  const userRoleIds = memberData.roles; // Массив ID ролей

  // Получаем все роли сервера
  const rolesRes = await fetch(`https://discord.com/api/v10/guilds/${guildId}/roles`, {
    headers: { Authorization: `Bot ${botToken}` }
  });
  if (!rolesRes.ok) return [];
  const allRoles = await rolesRes.json();

  // Сопоставляем ID с названиями и цветом (hex)
  const userRoleObjs = allRoles
    .filter((role: { id: string }) => userRoleIds.includes(role.id))
    .map((role: { name: string; color: number }) => ({
      name: role.name,
      color: `#${role.color.toString(16).padStart(6, '0')}` // hex-цвет
    }));

  return userRoleObjs;
}

// Обработчик GET-запроса
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);
    const searchParams = request.nextUrl.searchParams;
    const server = searchParams.get("server");

    // Готовим варианты поиска: строка, число, Long
    const searchVariants: { user_id: string | number | Long }[] = [
      { user_id: String(id).trim() }
    ];
    if (!isNaN(Number(id))) {
      searchVariants.push({ user_id: Number(id) });
      try {
        searchVariants.push({ user_id: Long.fromString(String(id)) });
      } catch {}
    }
    
    // Ищем пользователя по всем вариантам
    const user = await db.collection("users").findOne({ $or: searchVariants });
    if (!user) {
      return NextResponse.json({ error: "Пользователь не найден" }, { status: 404 });
    }

    // Получаем настоящие роли с сервера Discord
    let discord_roles = [];
    const botToken = process.env.DISCORD_BOT_TOKEN;
    // ID сервера по умолчанию
    const guildId = server || process.env.DISCORD_DEFAULT_GUILD_ID;
    if (botToken && id && guildId) {
      try {
        discord_roles = await getUserRolesFromDiscord(guildId, id, botToken);
      } catch {
        // Если ошибка — просто не добавляем роли
        discord_roles = [];
      }
    }

    // Возвращаем пользователя + настоящие роли
    return NextResponse.json({
      ...user,
      discord_roles
    });
  } catch (error) {
    console.error('Error in GET /api/user/[id]:', error);
    return NextResponse.json({ error: "Внутренняя ошибка сервера" }, { status: 500 });
  }
} 