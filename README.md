## Визитка / Портфолио

Современная публичная визитка на Next.js (App Router) с интерактивными разделами, личным кабинетом и интеграциями Discord. Оптимизировано под мобильные устройства, с плавными анимациями и тёмной темой.

### Технологии
- Next.js 15, React 19, TypeScript
- TailwindCSS, Framer Motion
- NextAuth (Discord OAuth)
- MongoDB (официальный драйвер)
- Docker, GitHub Actions (CI)

### Возможности
- Главная страница с секциями:
  - Hero, About, Experience, Projects, Contact
- Личный кабинет (`/dashboard`):
  - Авторизация через Discord
  - Профиль пользователя: баланс, роли, статистика, достижения
  - История транзакций, история наказаний (пагинация, фильтры)
  - Переключение серверов Discord (через env)
- Лидерборд (`/dashboard/leaderboard`):
  - Топ по активности/балансу/голосу/сообщениям/уровню
  - Обогащение профилей через Discord API (аватар, username) с кэшем в MongoDB
- Проекты (гребёнка проектов с модалками, галереями)
- Контакты c формой (Web3Forms)
- SEO: sitemap, robots; Security headers; Yandex.Metrika по env

---

## Быстрый старт

1) Установить зависимости:
```bash
npm ci
```
2) Создать `.env.local` по образцу `env.example` и заполнить значения.
3) Запустить Dev:
```bash
npm run dev
```
Откройте `http://localhost:3000`.

---

## Переменные окружения
Смотри `env.example` и заполни:
- NextAuth: `NEXTAUTH_SECRET`, `NEXTAUTH_URL`
- MongoDB: `MONGODB_URI`, `MONGODB_DB`
- Discord OAuth: `DISCORD_CLIENT_ID`, `DISCORD_CLIENT_SECRET`
- Discord Bot (кэш и доп. данные): `DISCORD_BOT_TOKEN`
- Discord сервер по умолчанию: `DISCORD_DEFAULT_GUILD_ID`, `NEXT_PUBLIC_DEFAULT_GUILD_ID`, `NEXT_PUBLIC_DEFAULT_GUILD_NAME`
- Метрика: `NEXT_PUBLIC_YANDEX_METRIKA_ID`
- Формы: `NEXT_PUBLIC_WEB3FORMS_KEY`
- Сайт / Server Actions: `SITE_URL`, `SERVER_ACTIONS_ALLOWED_ORIGINS`

Важно: публичные ключи (начинающиеся с `NEXT_PUBLIC_`) видны в клиенте. Секреты — только BE-переменные.

---

## Безопасность и приватность
- Нет хардкодов секретов в коде/конфиге
- Яндекс.Метрика подключается только если задан `NEXT_PUBLIC_YANDEX_METRIKA_ID`
- Discord Guild ID и домен — через env
- Web3Forms ключ вынесен в `NEXT_PUBLIC_WEB3FORMS_KEY`
- CSP/Headers заданы в `next.config.ts`
- `.gitignore` и `.dockerignore` защищают от утечки артефактов и env

Проведён аудит на наличие:
- секретов (ключей, токенов) в коде — отсутствуют
- персональных данных — почта/телеграм/дискорд контактные, намеренно публичные
- доменных хардкодов — переведены в env (`SITE_URL`, robots.txt пример)

---

## Docker
Сборка и запуск:
```bash
docker build -t visitka .
docker run --rm -p 3000:3000 \
  -e NEXTAUTH_URL=https://example.com \
  -e NEXTAUTH_SECRET=... \
  -e MONGODB_URI=... -e MONGODB_DB=... \
  -e DISCORD_CLIENT_ID=... -e DISCORD_CLIENT_SECRET=... \
  -e DISCORD_BOT_TOKEN=... \
  -e NEXT_PUBLIC_YANDEX_METRIKA_ID=102288892 \
  -e NEXT_PUBLIC_WEB3FORMS_KEY=... \
  -e DISCORD_DEFAULT_GUILD_ID=... \
  -e NEXT_PUBLIC_DEFAULT_GUILD_ID=... \
  -e NEXT_PUBLIC_DEFAULT_GUILD_NAME="My Server" \
  -e SITE_URL=https://example.com \
  -e SERVER_ACTIONS_ALLOWED_ORIGINS=example.com \
  visitka
```

---

## CI
В репозитории настроен GitHub Actions (`.github/workflows/ci.yml`):
- Установка зависимостей, lint, build
- Для сборки на CI нужны безопасные значения env (можно заглушки)

---

## Публикация на GitHub
```bash
git add .
git commit -m "chore: public release"
git push
```

---

## Лицензия
MIT — см. `LICENSE`.
