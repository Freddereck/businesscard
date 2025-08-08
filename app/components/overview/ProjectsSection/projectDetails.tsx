import { translations } from '../../../translations';
import React from 'react';

export const getProjectDetails = (t: typeof translations['ru']): Record<string, React.ReactNode> => ({
  robinMain: (
    <>
      <p className="text-gray-300 mb-6">{t.projects.descriptions.robinMain}</p>
      <div className="space-y-6 pr-4">
        <div className="bg-white/5 rounded-xl p-4">
          <h4 className="text-lg font-semibold mb-3 text-green-400">💰 {t.projects.sections.economy}</h4>
          <ul className="list-disc list-inside text-gray-400 space-y-2 ml-2">
            {t.projects.descriptions.details.robinMain.economy.map((item: string, i: number) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="bg-white/5 rounded-xl p-4">
          <h4 className="text-lg font-semibold mb-3 text-purple-400">🎮 {t.projects.sections.entertainment}</h4>
          <ul className="list-disc list-inside text-gray-400 space-y-2 ml-2">
            {t.projects.descriptions.details.robinMain.entertainment.map((item: string, i: number) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="bg-white/5 rounded-xl p-4">
          <h4 className="text-lg font-semibold mb-3 text-blue-400">👥 {t.projects.sections.social}</h4>
          <ul className="list-disc list-inside text-gray-400 space-y-2 ml-2">
            {t.projects.descriptions.details.robinMain.social.map((item: string, i: number) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="bg-white/5 rounded-xl p-4">
          <h4 className="text-lg font-semibold mb-3 text-pink-400">🎫 {t.projects.sections.admin}</h4>
          <ul className="list-disc list-inside text-gray-400 space-y-2 ml-2">
            {t.projects.descriptions.details.robinMain.admin.map((item: string, i: number) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="bg-white/5 rounded-xl p-4">
          <h4 className="text-lg font-semibold mb-3 text-yellow-400">🏆 {t.projects.sections.progress}</h4>
          <ul className="list-disc list-inside text-gray-400 space-y-2 ml-2">
            {t.projects.descriptions.details.robinMain.progress.map((item: string, i: number) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  ),
  robinStaff: (
    <>
      <p className="text-gray-300 mb-6">{t.projects.descriptions.robinStaff}</p>
      <div className="space-y-6 pr-4">
        <div className="bg-white/5 rounded-xl p-4">
          <h4 className="text-lg font-semibold mb-3 text-purple-400">{t.projects.sections.punishments}</h4>
          <ul className="list-disc list-inside text-gray-400 space-y-2 ml-2">
            {t.projects.descriptions.details.robinStaff.punishments.map((item: string, i: number) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="bg-white/5 rounded-xl p-4">
          <h4 className="text-lg font-semibold mb-3 text-blue-400">{t.projects.sections.staff}</h4>
          <ul className="list-disc list-inside text-gray-400 space-y-2 ml-2">
            {t.projects.descriptions.details.robinStaff.staff.map((item: string, i: number) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="bg-white/5 rounded-xl p-4">
          <h4 className="text-lg font-semibold mb-3 text-green-400">{t.projects.sections.smart}</h4>
          <ul className="list-disc list-inside text-gray-400 space-y-2 ml-2">
            {t.projects.descriptions.details.robinStaff.smart.map((item: string, i: number) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="bg-white/5 rounded-xl p-4">
          <h4 className="text-lg font-semibold mb-3 text-pink-400">{t.projects.sections.tech}</h4>
          <ul className="list-disc list-inside text-gray-400 space-y-2 ml-2">
            {t.projects.descriptions.details.robinStaff.tech.map((item: string, i: number) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  ),
  robinCards: (
    <>
      <p className="text-gray-300 mb-6">{t.projects.descriptions.robinCards}</p>
      <div className="space-y-6 pr-4">
        <div className="bg-white/5 rounded-xl p-4">
          <h4 className="text-lg font-semibold mb-3 text-purple-400">{t.projects.sections.collection}</h4>
          <ul className="list-disc list-inside text-gray-400 space-y-2 ml-2">
            {t.projects.descriptions.details.robinCards.collection.map((item: string, i: number) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="bg-white/5 rounded-xl p-4">
          <h4 className="text-lg font-semibold mb-3 text-blue-400">{t.projects.sections.mechanics}</h4>
          <ul className="list-disc list-inside text-gray-400 space-y-2 ml-2">
            {t.projects.descriptions.details.robinCards.mechanics.map((item: string, i: number) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="bg-white/5 rounded-xl p-4">
          <h4 className="text-lg font-semibold mb-3 text-green-400">{t.projects.sections.technical}</h4>
          <ul className="list-disc list-inside text-gray-400 space-y-2 ml-2">
            {t.projects.descriptions.details.robinCards.tech.map((item: string, i: number) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  ),
  standoffer: (
    <>
      <p className="text-gray-300 mb-4">{t.projects.descriptions.standoffer}</p>
      <ul className="list-disc list-inside text-gray-400 space-y-2">
        {t.projects.descriptions.details.standoffer.map((item: string, i: number) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </>
  ),
  grisha: (
    <>
      <p className="text-gray-300 mb-4">{t.projects.descriptions.grisha}</p>
      <ul className="list-disc list-inside text-gray-400 space-y-2">
        {t.projects.descriptions.details.grisha.map((item: string, i: number) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </>
  ),
  velyateammates: (
    <>
      <p className="text-gray-300 mb-4">{t.projects.descriptions.velyateammates}</p>
      <ul className="list-disc list-inside text-gray-400 space-y-2">
        {t.projects.descriptions.details.velyateammates.map((item: string, i: number) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
      <a
        href="https://t.me/VelyaTeammates_bot"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 transition-colors rounded-lg text-white w-full mt-4"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
        </svg>
        {t.projects.viewBot}
      </a>
    </>
  ),
  robinanonim: (
    <>
      <p className="text-gray-300 mb-4">{t.projects.descriptions.robinanonim}</p>
      <ul className="list-disc list-inside text-gray-400 space-y-2">
        {t.projects.descriptions.details.robinanonim.map((item: string, i: number) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
      <a
        href="https://t.me/MDerickSU_Bot"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 transition-colors rounded-lg text-white w-full mt-4"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
        </svg>
        {t.projects.viewBot}
      </a>
    </>
  ),
  oceanstudio: (
    <>
      <p className="text-gray-300 mb-4">{t.projects.descriptions.oceanstudio}</p>
      <ul className="list-disc list-inside text-gray-400 space-y-2">
        {t.projects.descriptions.details.oceanstudio.map((item: string, i: number) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
      <a
        href="https://vk.com/oceancraft"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 transition-colors rounded-lg text-white w-full mt-4"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.862-.523-2.049-1.709-1.033-1.021-1.487-1.157-1.745-1.157-.356 0-.458.102-.458.597v1.562c0 .34-.137.544-1.253.544-1.847 0-3.897-1.119-5.342-3.202-2.171-3.342-2.768-5.853-2.768-6.364 0-.272.102-.528.595-.528h1.744c.447 0 .61.234.784.828.86 2.483 2.299 4.66 2.891 4.66.224 0 .326-.102.326-.67V9.623c-.068-1.2-.697-1.302-.697-1.732 0-.204.17-.408.442-.408h2.741c.373 0 .509.204.509.643v3.473c0 .374.17.509.271.509.224 0 .414-.135.83-.55 1.286-1.44 2.197-3.658 2.197-3.658.119-.272.323-.526.814-.526h1.744c.525 0 .643.272.525.643-.204.94-2.197 3.76-2.197 3.76-.17.285-.238.44 0 .78.17.238.745.734 1.123 1.18.697.78 1.235 1.44 1.382 1.89.17.415-.068.627-.559.627z"/>
        </svg>
        {t.projects.viewVkGroup}
      </a>
    </>
  ),
  ucave: (
    <>
      <p className="text-gray-300 mb-4">{t.projects.descriptions.details.ucave.description}</p>
      <ul className="list-disc list-inside text-gray-400 space-y-2">
        {t.projects.descriptions.details.ucave.tags.map((item: string, i: number) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
      <a
        href="https://www.youtube.com/watch?v=uhIsakdRbXo"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 transition-colors rounded-lg text-white w-full mt-4"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
        </svg>
        {t.projects.sections.lastVideo}
      </a>
    </>
  ),
}); 