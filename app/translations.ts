export const translations = {
  ru: {
    nav: {
      home: 'Главная',
      about: 'Обо мне',
      experience: 'Опыт',
      projects: 'Проекты',
      contact: 'Контакты'
    },
    home: {
      title: 'Дерик',
      subtitle: 'Full-Stack Разработчик & Комьюнити-менеджер',
      description: 'Более 10 лет опыта в IT-сфере. Создаю инновационные решения для клиентов и помогаю брендам налаживать качественную связь с аудиторией.'
    },
    about: {
      title: 'Обо мне',
      age: 'Возраст',
      location: 'Местоположение',
      status: 'Статус',
      qualities: 'Личные качества',
      qualitiesList: 'Ответственный, пунктуальный, стрессоустойчивый',
      statusValue: 'Full-Stack разработчик, комьюнити-менеджер, руководитель проектов',
      description: 'Я — целеустремлённый и креативный разработчик с более чем 10-летним опытом в IT-сфере. Начав с создания серверов Minecraft, я постепенно расширил свои навыки до разработки Discord и Telegram ботов, а также управления крупными онлайн-сообществами.',
      additionalInfo: 'В дополнение к разработке, я специализируюсь на администрировании серверов на базе Debian, обеспечивая их бесперебойную работу, безопасность и оптимизацию.',
      conclusion: 'Мне нравится решать сложные задачи и создавать продукты, которые делают жизнь пользователей проще и интереснее. Я всегда стремлюсь к тому, чтобы мои проекты не просто работали, но и приносили реальную пользу сообществу.'
    },
    experience: {
      title: 'Опыт работы',
      currentRole: 'Текущая должность',
      skills: 'Навыки',
      technologies: 'Технологии',
      responsibilities: 'Обязанности',
      achievements: 'Достижения',
      timeline: {
        velyamedia: {
          title: 'VELYAmedia',
          period: '2022 - 2025',
          role: 'Руководитель ивент-проектов',
          sections: {
            community: {
              title: 'Комьюнити-менеджмент',
              items: [
                'Управление Discord сервером (90000+ участников)',
                'Администрирование Telegram каналов',
                'Развитие и поддержание активного комьюнити',
                'Разработка стратегий роста сообщества'
              ]
            },
            organization: {
              title: 'Организация и координация',
              items: [
                'Планирование и проведение онлайн-мероприятий',
                'Координация работы модераторского состава',
                'Разработка правил и гайдлайнов сообщества',
                'Обучение новых модераторов'
              ]
            },
            streaming: {
              title: 'Стриминг и медиа-поддержка',
              items: [
                'Модерация Twitch-трансляций',
                'Помощь в организации съёмок контента',
                'Техническая поддержка стримов',
                'Взаимодействие с аудиторией во время трансляций'
              ]
            }
          }
        },
        csgo: {
          title: 'CS:GO Dev',
          period: '2022',
          role: 'Администрирование/менеджер проекта',
          items: [
            'Создание сборок и их поддержка',
            'Менеджерство проектом',
            'Создание Discord'
          ]
        },
        minecraft: {
          title: 'Minecraft Development',
          period: '2012-2022',
          role: 'Владелец студии разработки',
          sections: {
            main: {
              title: 'Основная информация',
              items: [
                'Создание уникальных серверных сборок',
                'Администрирование игровых серверов на Linux (Debian)',
                'Комьюнити-менеджмент и работа с персоналом'
              ]
            },
            community: {
              title: 'Работа с сообществом',
              items: [
                'Управление командой модераторов',
                'Организация мероприятий и конкурсов',
                'Работа с обратной связью от игроков',
                'Разрешение конфликтных ситуаций'
              ]
            },
            technical: {
              title: 'Техническая часть',
              items: [
                'Установка и настройка серверного ПО',
                'Оптимизация производительности серверов',
                'Резервное копирование и восстановление данных',
                'Мониторинг и устранение сбоев'
              ]
            }
          }
        }
      }
    },
    projects: {
      title: 'Мои проекты',
      viewBot: 'Открыть бота',
      viewProject: 'Открыть проект',
      categories: {
        discord: 'Discord Боты',
        telegram: 'Telegram Боты',
        other: 'Другие проекты'
      },
      status: {
        active: 'Активен',
        frozen: 'Заморожен',
        closed: 'Закрыт'
      },
      descriptions: {
        robinMain: 'Многофункциональный серверный бот с экономической системой',
        robinStaff: 'Комплексная модераторская панель',
        robinCards: 'Интерактивная коллекционная карточная система',
        standoffer: 'Автоматизированный бот для Standoff 2 сообщества',
        grisha: 'Система вебхуков для сервера',
        velyateammates: 'Поисковая система тиммейтов для Standoff 2',
        robinanonim: 'Платформа для анонимных вопросов и ответов с реферальной системой',
        oceanstudio: 'Разработка серверов майнкрафт под заказ',
        // Новые подробные описания и списки для ProjectModal:
        details: {
          robinMain: {
            economy: ['Внутренняя валюта', 'Банковская система', 'Магазин предметов', 'Инвентарь пользователей'],
            entertainment: ['Казино', 'Скачки', 'Система достижений', 'Вопросы и викторины'],
            social: ['Кланы', 'Профили пользователей', 'Система уровней', 'Таблица лидеров', 'Система приглашений'],
            admin: ['Тикет-система', 'Кастомные роли', 'Инструменты модерации', 'Система спонсорства', 'Управление сообщениями'],
            progress: ['Система уровней', 'Награды и достижения', 'Рейтинги активности', 'Статистика пользователей']
          },
          robinStaff: {
            punishments: ['Предупреждения (warns) с указанием причины', 'Мьюты - временные запреты на общение', 'Баны - полные или временные блокировки'],
            staff: ['Система подачи заявок на должность модератора', 'Проведение собеседований', 'Управление ролями персонала', 'Система апелляций'],
            smart: ['Автоматическое снятие наказаний по истечении срока', 'Система логирования всех действий модерации', 'Защита от потери данных'],
            tech: ['Написано на Python с использованием библиотеки disnake', 'MongoDB для надёжного хранения данных', 'Система индексов для быстрой работы', 'Поддержка SSL-подключения', 'Система автоматического переподключения к базе данных']
          },
          robinCards: {
            collection: ['Карточки из разных вселенных (Demon Slayer, Valorant, Genshin Impact)', 'Система тиров с разными шансами выпадения', 'Бонусы за собранные коллекции'],
            mechanics: ['Башня улучшений для получения бонусов', 'Система обмена карточками', 'Система кулдаунов и балансировки'],
            tech: ['MongoDB для хранения данных', 'Disnake (Python) для взаимодействия с Discord API', 'Асинхронная архитектура']
          },
          standoffer: ['Автоматизированные форумные реплаеры', 'Система практик и дуэлей', 'Голосовые комнаты и управление ими', 'Рыночный функционал и система подачи заявок'],
          grisha: ['Интеграция с различными сервисами', 'Автоматизация процессов'],
          velyateammates: ['Анкетирование игроков', 'Автоматический поиск подходящих тиммейтов'],
          robinanonim: [
            'Автоматически оставляет комментарий с кнопкой под новым постом в обсуждении канала',
            'Уникальная ссылка для анонимных вопросов через /start',
            'Полная анонимность пользователей',
            'Возможность блокировки и игнорирования пользователей',
            'Админ получает вопросы с id отправителя и кнопками для управления',
            'SQLite для хранения пользователей и вопросов',
            'Антиспам, фильтр ссылок, удаление системных сообщений',
            'Статистика по вопросам и активности',
            'Гибкая настройка через config.js'
          ],
          oceanstudio: ['Создание уникальных серверных сборок', 'Разработка плагинов и модификаций', 'Настройка и оптимизация серверов'],
          ucave: {
            description: 'Крупный медиа-проект Minecraft с его собственной студией разработки, серверами и активным сообществом. Проект успешно работал, но был закрыт по личным причинам.',
            tags: ['Медиа', 'Minecraft', 'Разработка'],
            lastVideo: 'Последний Видео',
            status: 'Ликвидирован',
            title: 'uCave - Медиа-проект'
          }
        }
      },
      sections: {
        economy: 'Экономика',
        entertainment: 'Развлечения',
        social: 'Социальные функции',
        admin: 'Утилиты для администрации',
        progress: 'Достижения и Прогресс',
        punishments: 'Система наказаний',
        staff: 'Управление персоналом',
        smart: 'Умные функции',
        tech: 'Технические особенности',
        collection: 'Коллекционирование',
        mechanics: 'Игровые механики',
        technical: 'Техническая реализация',
        tags: 'Теги',
        lastVideo: 'Последний видео-ролик',
      },
      tags: {
        economy: "Экономика",
        profiles: "Профили",
        tickets: "Тикеты",
        moderation: "Модерация",
        recruitment: "Рекрутинг",
        statistics: "Статистика",
        cards: "Карточки",
        clans: "Кланы",
        combat: "Боёвка",
        forums: "Форумы",
        practices: "Практики",
        duels: "Дуэли",
        webhooks: "Вебхуки",
        integrations: "Интеграции",
        search: "Поиск",
        questionnaires: "Анкетирование",
        anonymity: "Анонимность",
        referral: "Реферальная система",
        development: "Разработка",
        minecraft: "Minecraft"
      },
      clickHint: "👆 Нажмите на проект, чтобы увидеть подробную информацию и скриншоты",
      velyamediaTitle: "VELYAmedia Discord Боты",
      velyamediaSubtitle: "Все представленные Discord боты являются частью единой экосистемы VELYAmedia",
      otherBotsTitle: "Остальные Discord Боты",
      otherBotsSubtitle: "Отдельные проекты, не входящие в экосистему VELYAmedia",
      viewVkGroup: "Группа ВКонтакте",
      modal: {
        screenshots: "Скриншоты",
        toBeAdded: "будет добавлен позже"
      },
      other: {
        ucave: {
          title: 'uCave - Медиа-проект',
          description: 'Крупный медиа-проект Minecraft с его собственной студией разработки, серверами и активным сообществом. Проект успешно работал, но был закрыт по личным причинам.',
          status: 'Ликвидирован',
          tags: {
            media: 'Медиа',
            minecraft: 'Minecraft',
            development: 'Разработка'
          },
          lastVideo: 'Последний Видео'
        }
      }
    },
    contact: {
      title: 'Контакты',
      email: 'Email',
      telegram: 'Telegram',
      discord: 'Discord',
      sendMessage: 'Отправить сообщение',
      copyright: `© ${new Date().getFullYear()} Дерик. Все права защищены.`
    },
    footer: {
      copyright: `© ${new Date().getFullYear()} Дерик. Все права защищены.`,
      terms: 'Условия работы',
    },
    notFound: {
      title: 'Страница не найдена',
      description: 'Возможно, вы ошиблись адресом или страница была удалена.',
      home: 'На главную',
      services: 'Услуги',
      contact: 'Контакты'
    }
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      contact: 'Contact'
    },
    home: {
      title: 'Derick',
      subtitle: 'Full-Stack Developer & Community Manager',
      description: 'Over 10 years of experience in IT. Creating innovative solutions for clients and helping brands build quality connections with their audience.'
    },
    about: {
      title: 'About Me',
      age: 'Age',
      location: 'Location',
      status: 'Status',
      qualities: 'Personal Qualities',
      qualitiesList: 'Responsible, punctual, stress-resistant',
      statusValue: 'Full-Stack developer, community manager, project lead',
      description: 'I am a goal-oriented and creative developer with over 10 years of experience in IT. Starting with Minecraft server development, I gradually expanded my skills to Discord and Telegram bot development, as well as managing large online communities.',
      additionalInfo: 'In addition to development, I specialize in Debian-based server administration, ensuring their reliable operation, security, and optimization.',
      conclusion: 'I enjoy solving complex problems and creating products that make users\' lives easier and more interesting. I always strive for my projects not just to work, but to bring real value to the community.'
    },
    experience: {
      title: 'Work Experience',
      currentRole: 'Current Role',
      skills: 'Skills',
      technologies: 'Technologies',
      responsibilities: 'Responsibilities',
      achievements: 'Achievements',
      timeline: {
        velyamedia: {
          title: 'VELYAmedia',
          period: '2022 - 2025',
          role: 'Event Projects Manager',
          sections: {
            community: {
              title: 'Community Management',
              items: [
                'Managing Discord server (90,000+ members)',
                'Administering Telegram channels',
                'Developing and maintaining an active community',
                'Creating community growth strategies'
              ]
            },
            organization: {
              title: 'Organization and Coordination',
              items: [
                'Planning and running online events',
                'Coordinating the moderation team',
                'Developing community rules and guidelines',
                'Training new moderators'
              ]
            },
            streaming: {
              title: 'Streaming and Media Support',
              items: [
                'Moderating Twitch streams',
                'Assisting with content production',
                'Providing technical support for streams',
                'Engaging with the audience during broadcasts'
              ]
            }
          }
        },
        csgo: {
          title: 'CS:GO Dev',
          period: '2022',
          role: 'Administrator / Project Manager',
          items: [
            'Creating and maintaining builds',
            'Project management',
            'Creating Discord server'
          ]
        },
        minecraft: {
          title: 'Minecraft Development',
          period: '2012-2022',
          role: 'Development Studio Owner',
          sections: {
            main: {
              title: 'Core Information',
              items: [
                'Creating unique server builds',
                'Administering game servers on Linux (Debian)',
                'Community management and staff operations'
              ]
            },
            community: {
              title: 'Community Work',
              items: [
                'Managing the moderation team',
                'Organizing events and contests',
                'Handling player feedback',
                'Resolving conflict situations'
              ]
            },
            technical: {
              title: 'Technical Aspects',
              items: [
                'Installing and configuring server software',
                'Optimizing server performance',
                'Backup and data recovery',
                'Monitoring and troubleshooting issues'
              ]
            }
          }
        }
      }
    },
    projects: {
      title: 'My Projects',
      viewBot: 'Open Bot',
      viewProject: 'Open Project',
      categories: {
        discord: 'Discord Bots',
        telegram: 'Telegram Bots',
        other: 'Other Projects'
      },
      status: {
        active: 'Active',
        frozen: 'Frozen',
        closed: 'Closed'
      },
      descriptions: {
        robinMain: 'Multifunctional server bot with economic system',
        robinStaff: 'Comprehensive moderation panel',
        robinCards: 'Interactive card collection system',
        standoffer: 'Automated bot for Standoff 2 community',
        grisha: 'Server webhook system',
        velyateammates: 'Teammate search system for Standoff 2',
        robinanonim: 'Anonymous questions platform',
        oceanstudio: 'Custom Minecraft server development',
        // Новые подробные описания и списки для ProjectModal:
        details: {
          robinMain: {
            economy: ['Internal currency', 'Banking system', 'Item shop', 'User inventory'],
            entertainment: ['Casino', 'Races', 'Achievement system', 'Questions and quizzes'],
            social: ['Clans', 'User profiles', 'Level system', 'Leaderboard', 'Invitation system'],
            admin: ['Ticket system', 'Custom roles', 'Moderation tools', 'Sponsorship system', 'Message management'],
            progress: ['Level system', 'Awards and achievements', 'Activity ratings', 'User statistics']
          },
          robinStaff: {
            punishments: ['Warnings (warns) with reason', 'Mutes - temporary communication bans', 'Bans - full or temporary bans'],
            staff: ['Application system for moderator position', 'Conducting interviews', 'Managing staff roles', 'Appeal system'],
            smart: ['Automatic removal of punishments after expiration', 'Moderation logging for all actions', 'Data protection'],
            tech: ['Written in Python using the disnake library', 'MongoDB for reliable data storage', 'Index system for fast operation', 'SSL support', 'Automatic database reconnection system']
          },
          robinCards: {
            collection: ['Cards from different universes (Demon Slayer, Valorant, Genshin Impact)', 'System of draws with different chances of dropping', 'Bonuses for collected collections'],
            mechanics: ['Upgrade tower for bonus', 'Card exchange system', 'Cooldown and balancing system'],
            tech: ['MongoDB for data storage', 'Disnake (Python) for interaction with Discord API', 'Asynchronous architecture']
          },
          standoffer: ['Automated forum repliers', 'System of practices and duels', 'Voice chatrooms and management', 'Marketplace functionality and application system'],
          grisha: ['Integration with various services', 'Automation of processes'],
          velyateammates: ['Player surveys', 'Automatic search for suitable teammates'],
          robinanonim: ['Referral system to ask a question', 'Full anonymity of users'],
          oceanstudio: ['Creating unique server builds', 'Plugin and modification development', 'Server configuration and optimization'],
          ucave: {
            description: 'Major Minecraft media project with its own development studio, servers, and active community. The project operated successfully but was closed for personal reasons.',
            tags: ['Media', 'Minecraft', 'Development'],
            lastVideo: 'Last Video',
            status: 'Liquidated',
            title: 'uCave - Media Project'
          }
        }
      },
      sections: {
        economy: 'Economy',
        entertainment: 'Entertainment',
        social: 'Social Features',
        admin: 'Admin Utilities',
        progress: 'Achievements & Progress',
        punishments: 'Punishment System',
        staff: 'Staff Management',
        smart: 'Smart Features',
        tech: 'Technical Features',
        collection: 'Collection',
        mechanics: 'Game Mechanics',
        technical: 'Technical Implementation',
        tags: 'Tags',
        lastVideo: 'Last Video',
      },
      tags: {
        economy: "Economy",
        profiles: "Profiles",
        tickets: "Tickets",
        moderation: "Moderation",
        recruitment: "Recruitment",
        statistics: "Statistics",
        cards: "Cards",
        clans: "Clans",
        combat: "Combat",
        forums: "Forums",
        practices: "Practices",
        duels: "Duels",
        webhooks: "Webhooks",
        integrations: "Integrations",
        search: "Search",
        questionnaires: "Questionnaires",
        anonymity: "Anonymity",
        referral: "Referral System",
        development: "Development",
        minecraft: "Minecraft"
      },
      clickHint: "👆 Click on a project to see detailed information and screenshots",
      velyamediaTitle: "VELYAmedia Discord Bots",
      velyamediaSubtitle: "All presented Discord bots are part of the VELYAmedia ecosystem",
      otherBotsTitle: "Other Discord Bots",
      otherBotsSubtitle: "Separate projects not part of the VELYAmedia ecosystem",
      viewVkGroup: "VK Group",
      modal: {
        screenshots: "Screenshots",
        toBeAdded: "will be added later"
      },
      other: {
        ucave: {
          title: 'uCave - Media Project',
          description: 'Major Minecraft media project with its own development studio, servers, and active community. The project operated successfully but was closed for personal reasons.',
          status: 'Liquidated',
          tags: {
            media: 'Media',
            minecraft: 'Minecraft',
            development: 'Development'
          },
          lastVideo: 'Last Video'
        }
      }
    },
    contact: {
      title: 'Contact',
      email: 'Email',
      telegram: 'Telegram',
      discord: 'Discord',
      sendMessage: 'Send Message',
      copyright: `© ${new Date().getFullYear()} Derick. All rights reserved.`
    },
    footer: {
      copyright: `© ${new Date().getFullYear()} Derick. All rights reserved.`,
      terms: 'Terms of Service',
    },
    notFound: {
      title: 'Page Not Found',
      description: 'The page you are looking for does not exist or has been removed.',
      home: 'Back to Home',
      services: 'Services',
      contact: 'Contact'
    }
  }
}; 