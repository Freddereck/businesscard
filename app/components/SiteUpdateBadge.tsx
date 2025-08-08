import { FC } from 'react';

const SiteUpdateBadge: FC = () => (
  <div
    className="fixed z-50 bottom-4 right-4 px-4 py-2 rounded-xl bg-black/60 border border-gradient-to-r from-purple-400 via-pink-400 to-red-400 text-white text-xs md:text-sm shadow-lg backdrop-blur-md animate-fade-in"
    style={{ borderImage: 'linear-gradient(90deg, #a78bfa, #f472b6, #f87171) 1' }}
    aria-label="Последнее обновление сайта 22.07.2025"
    tabIndex={0}
  >
    <span className="font-semibold">Последнее обновление сайта</span> <span className="opacity-80">22.07.2025</span>
  </div>
);

export default SiteUpdateBadge;

// Tailwind animation (add to globals.css if не хватает):
// @keyframes fade-in { from { opacity: 0; transform: translateY(20px);} to { opacity: 1; transform: none;} }
// .animate-fade-in { animation: fade-in 0.8s cubic-bezier(0.4,0,0.2,1) both; } 