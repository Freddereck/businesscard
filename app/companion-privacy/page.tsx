"use client";
import { useState } from "react";
import Head from "next/head";

const privacyContent = {
  ru: {
    title: "Политика конфиденциальности Telegram-бота «Поиск тиммейтов | Standoff 2»",
    effectiveDate: "Дата вступления в силу: 20.07.2025",
    updatedDate: "Последнее обновление: 20.07.2025",
    glossary: [
      { term: 'Разработчик', def: 'лицо, управляющее ботом.' },
      { term: 'Пользователь', def: 'лицо, использующее бота.' },
      { term: 'Сервис', def: 'Telegram-бот «Поиск тиммейтов | Standoff 2».' },
      { term: 'Платформа', def: 'Telegram Messenger Inc.' },
      { term: 'Политика', def: 'настоящий документ.' },
    ],
    telegramNotice: `Бот не является продуктом Telegram. Все отношения регулируются только между пользователем и разработчиком. Подробнее: https://telegram.org/privacy-tpa`,
    userRights: [
      'Получить копию всех данных',
      'Удалить данные',
      'Ограничить обработку',
      'Отозвать согласие',
      'Подать жалобу в надзорный орган',
    ],
    userDuties: [
      'Предоставлять достоверные данные',
      'Соблюдать условия политики',
      'Не размещать контактные данные в анкете, если функционал бота это не предусматривает',
      'Не заниматься мошенничеством или обманом других пользователей',
      'Не выдавать себя за другого человека или использовать чужие данные',
      'Не использовать бота для спама, оскорблений или преследования',
      'Не нарушать правила игры Standoff 2 и не поощрять читерство',
    ],
    liability: 'Разработчик не несёт ответственности за сбои Telegram, действия третьих лиц, а также за публичные данные, размещённые пользователем.',
    policyPublic: 'Политика всегда доступна по ссылке и предоставляется по запросу.',
    consequences: 'Нарушение правил может привести к блокировке аккаунта, удалению данных и передаче информации о мошенничестве в соответствующие органы.',
    fraudReporting: 'Данные о мошенничестве, нарушениях и подозрительной активности могут быть переданы в правоохранительные органы, администрацию Telegram или игровую платформу Standoff 2.',
    sections: [
      {
        heading: "1. Общие положения",
        text: `Данный Telegram-бот (далее — «Сервис») предназначен для подбора тиммейтов в игре Standoff 2. Использование Сервиса означает ваше согласие с настоящей Политикой конфиденциальности.\n\nСервис разработан независимым лицом (далее — «Разработчик») и не является продуктом Telegram или Axlebolt. Взаимоотношения регулируются исключительно между пользователем и Разработчиком.`
      },
      {
        heading: "2. Согласие на обработку данных",
        text: `Нажимая /start, вы выражаете согласие на:\n\n- Обработку данных, указанных в разделе 3;\n- Получение информационных и рекламных сообщений в личные сообщения Telegram от имени Сервиса (не чаще установленной разумной периодичности);\n- Условия настоящей Политики.`
      },
      {
        heading: "3. Какие данные мы собираем",
        text: `Сервис получает и обрабатывает только те данные, которые вы добровольно предоставляете:\n\n- Telegram ID и username (автоматически при запуске);\n- Game ID (игровой идентификатор в Standoff 2);\n- MMR / рейтинг (если указан);\n- Любая дополнительная информация, которую вы вводите по собственному желанию (стиль игры, роль и т.д.).`
      },
      {
        heading: "4. Цели обработки данных",
        text: `Ваши данные используются исключительно для:\n\n- Подбора подходящих тиммейтов;\n- Отображения профиля игрока внутри бота;\n- Связи с вами (например, через сообщения в Telegram);\n- Отправки рекламных или информационных сообщений, связанных с тематикой Standoff 2 или игровым сообществом.`
      },
      {
        heading: "5. Хранение и безопасность",
        text: `Данные хранятся в защищённой базе данных и не передаются третьим лицам без вашего согласия.\n\nРазработчик принимает все разумные меры по защите данных от несанкционированного доступа, утечек и иных рисков.\n\nДоступ к данным имеют только лица, участвующие в сопровождении бота и только в пределах, необходимых для работы Сервиса.`
      },
      {
        heading: "6. Права пользователя",
        text: `Вы имеете право:\n\n- Получить информацию о том, какие данные на вас хранятся;\n- Запросить исправление или удаление своих данных;\n- Отказаться от получения рекламных сообщений (для этого используйте команду /optout);\n- Полностью удалить свой профиль, используя команду /delete.\n\nВсе запросы обрабатываются в течение до 30 дней с момента обращения.`
      },
      {
        heading: "7. Изменения в политике",
        text: `Разработчик оставляет за собой право вносить изменения в настоящую Политику. Обновления публикуются внутри бота или на странице проекта (если имеется). Дальнейшее использование Сервиса после внесения изменений считается согласием с новой редакцией.`
      }
    ]
  },
  en: {
    title: "Privacy Policy for Telegram Bot 'Teammate Finder | Standoff 2'",
    effectiveDate: "Effective Date: 20.07.2025",
    updatedDate: "Last Updated: 20.07.2025",
    glossary: [
      { term: 'Developer', def: 'the person managing the bot.' },
      { term: 'User', def: 'the person using the bot.' },
      { term: 'Service', def: "Telegram bot 'Teammate Finder | Standoff 2'." },
      { term: 'Platform', def: 'Telegram Messenger Inc.' },
      { term: 'Policy', def: 'this document.' },
    ],
    telegramNotice: `The bot is not a product of Telegram. All relations are governed solely between the user and the developer. More: https://telegram.org/privacy-tpa`,
    userRights: [
      'Obtain a copy of all data',
      'Delete data',
      'Restrict processing',
      'Withdraw consent',
      'File a complaint with a supervisory authority',
    ],
    userDuties: [
      'Provide accurate data',
      'Comply with the terms of the policy',
      'Do not post contact details in the profile if the bot functionality does not allow it',
      'Do not engage in fraud or deception of other users',
      'Do not impersonate another person or use someone else\'s data',
      'Do not use the bot for spam, insults, or harassment',
      'Do not violate the rules of the Standoff 2 game and do not encourage cheating',
    ],
    liability: 'The developer is not responsible for Telegram failures, actions of third parties, or public data posted by the user.',
    policyPublic: 'The policy is always available via link and can be provided upon request.',
    consequences: 'Violation of the rules may result in account blocking, data deletion, and the transfer of information about fraud to the relevant authorities.',
    fraudReporting: 'Data on fraud, violations, and suspicious activity may be transferred to law enforcement agencies, the Telegram administration, or the Standoff 2 gaming platform.',
    sections: [
      {
        heading: "1. General Provisions",
        text: `This Telegram bot (hereinafter referred to as the "Service") is designed to help users find teammates in the game Standoff 2. By using the Service, you agree to this Privacy Policy.\n\nThe Service is developed by an independent individual (hereinafter referred to as the "Developer") and is not a product of Telegram or Axlebolt. The relationship is solely between the user and the Developer.`
      },
      {
        heading: "2. Consent to Data Processing",
        text: `By clicking /start, you consent to:\n\n- The processing of data specified in Section 3;\n- Receiving informational and promotional messages in your Telegram direct messages from the Service (no more than a reasonable frequency);\n- The terms of this Policy.`
      },
      {
        heading: "3. What Data We Collect",
        text: `The Service receives and processes only the data you voluntarily provide:\n\n- Telegram ID and username (automatically upon launch);\n- Game ID (your Standoff 2 game identifier);\n- MMR / rating (if specified);\n- Any additional information you enter voluntarily (play style, role, etc.).`
      },
      {
        heading: "4. Purposes of Data Processing",
        text: `Your data is used exclusively for:\n\n- Finding suitable teammates;\n- Displaying your player profile within the bot;\n- Contacting you (e.g., via Telegram messages);\n- Sending promotional or informational messages related to Standoff 2 or the gaming community.`
      },
      {
        heading: "5. Data Storage and Security",
        text: `Data is stored in a secure database and is not shared with third parties without your consent.\n\nThe Developer takes all reasonable measures to protect data from unauthorized access, leaks, and other risks.\n\nOnly persons involved in maintaining the bot have access to the data, and only to the extent necessary for the operation of the Service.`
      },
      {
        heading: "6. User Rights",
        text: `You have the right to:\n\n- Obtain information about what data is stored about you;\n- Request correction or deletion of your data;\n- Opt out of receiving promotional messages (use the /optout command);\n- Completely delete your profile using the /delete command.\n\nAll requests are processed within 30 days of receipt.`
      },
      {
        heading: "7. Changes to the Policy",
        text: `The Developer reserves the right to make changes to this Policy. Updates are published within the bot or on the project page (if available). Continued use of the Service after changes are made constitutes acceptance of the new version of the Policy.`
      }
    ]
  }
};

export default function CompanionPrivacyPage() {
  const [lang, setLang] = useState<'ru' | 'en'>('ru');
  const t = privacyContent[lang];

  return (
    <>
      <Head>
        <title>{lang === 'ru' ? 'Политика конфиденциальности Telegram-бота' : 'Privacy Policy for Telegram Bot'}</title>
        <meta name="description" content={lang === 'ru' ? 'Политика конфиденциальности Telegram-бота «Поиск тиммейтов | Standoff 2».' : 'Privacy Policy for Telegram Bot Teammate Finder | Standoff 2.'} />
      </Head>
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black py-16 px-4">
        <div className="max-w-2xl w-full bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 shadow-xl animate-fade-in">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">
              {t.title}
            </h1>
            <div className="flex gap-2">
              <button
                onClick={() => setLang('ru')}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${lang === 'ru' ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
                aria-label="Русский"
                tabIndex={0}
              >
                RU
              </button>
              <button
                onClick={() => setLang('en')}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${lang === 'en' ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
                aria-label="English"
                tabIndex={0}
              >
                EN
              </button>
            </div>
          </div>
          <div className="mb-4 text-gray-400 text-sm flex flex-col gap-1">
            <span>{t.effectiveDate}</span>
            <span>{t.updatedDate}</span>
          </div>
          <div className="mb-8">
            <div className="mb-6">
              <h2 className="text-lg font-bold mb-2 text-blue-400">{lang === 'ru' ? 'Термины и определения' : 'Terms and Definitions'}</h2>
              <ul className="list-disc pl-5 text-white/90 text-base leading-relaxed space-y-1">
                {t.glossary.map((item) => (
                  <li key={item.term}><span className="font-semibold text-blue-300">{item.term}:</span> {item.def}</li>
                ))}
              </ul>
            </div>
            <div className="mb-6">
              <h2 className="text-lg font-bold mb-2 text-blue-400">{lang === 'ru' ? 'Отношения с Telegram' : 'Relations with Telegram'}</h2>
              <p className="text-white/90 text-base leading-relaxed">
                {t.telegramNotice}
              </p>
            </div>
            <div className="mb-6">
              <h2 className="text-lg font-bold mb-2 text-blue-400">{lang === 'ru' ? 'Права пользователя' : 'User Rights'}</h2>
              <ul className="list-disc pl-5 text-white/90 text-base leading-relaxed space-y-1">
                {t.userRights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="mb-6">
              <h2 className="text-lg font-bold mb-2 text-blue-400">{lang === 'ru' ? 'Обязанности пользователя' : 'User Duties'}</h2>
              <ul className="list-disc pl-5 text-white/90 text-base leading-relaxed space-y-1">
                {t.userDuties.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="mb-6">
              <h2 className="text-lg font-bold mb-2 text-blue-400">{lang === 'ru' ? 'Ограничение ответственности' : 'Limitation of Liability'}</h2>
              <p className="text-white/90 text-base leading-relaxed">{t.liability}</p>
            </div>
            <div className="mb-6">
              <h2 className="text-lg font-bold mb-2 text-blue-400">{lang === 'ru' ? 'Публичность политики' : 'Policy Publicity'}</h2>
              <p className="text-white/90 text-base leading-relaxed">{t.policyPublic}</p>
            </div>
            <div className="mb-6">
              <h2 className="text-lg font-bold mb-2 text-blue-400">{lang === 'ru' ? 'Последствия нарушений' : 'Consequences of Violations'}</h2>
              <p className="text-white/90 text-base leading-relaxed">{t.consequences}</p>
            </div>
            <div className="mb-6">
              <h2 className="text-lg font-bold mb-2 text-blue-400">{lang === 'ru' ? 'Сообщение о мошенничестве' : 'Fraud Reporting'}</h2>
              <p className="text-white/90 text-base leading-relaxed">{t.fraudReporting}</p>
            </div>
          </div>
          <div className="space-y-8">
            {t.sections.map((section) => (
              <div key={section.heading} className="bg-black/30 rounded-xl p-6 border border-white/10 shadow-lg">
                <h2 className="text-lg font-bold mb-2 text-blue-400">{section.heading}</h2>
                <p className="text-white/90 text-base leading-relaxed whitespace-pre-line">{section.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
} 