import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { getProjectDetails } from './projectDetails';

type MobileProjectModalProps = {
  activeProject: string;
  t: typeof import('../../../translations').translations['ru'];
  projectImages: Record<string, string[]>;
  closeModal: () => void;
  handleSetImage: (img: string | null) => void;
};

const MobileProjectModal: React.FC<MobileProjectModalProps> = ({
  activeProject,
  t,
  projectImages,
  closeModal,
  handleSetImage,
}) => {
  const details: Record<string, React.ReactNode> = getProjectDetails(t);
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/80 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.98, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.98, opacity: 0 }}
        className="relative w-[90vw] max-w-[340px] max-h-[80vh] bg-[#0a0a0a] rounded-lg border border-white/10 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky header с крестиком */}
        <div className="sticky top-0 bg-[#0a0a0a] z-10 px-4 pt-4 pb-2 flex items-center justify-between">
          <h3 className="text-lg font-bold truncate">
            {activeProject === 'robinMain' && 'RobinMain'}
            {activeProject === 'robinStaff' && 'RobinStaff'}
            {activeProject === 'robinCards' && 'RobinCards'}
            {activeProject === 'standoffer' && 'Главный Стандоффер'}
            {activeProject === 'grisha' && 'Гриша'}
            {activeProject === 'velyateammates' && '@VelyaTeammates_bot'}
            {activeProject === 'robinanonim' && '@MDerickSU_Bot'}
            {activeProject === 'oceanstudio' && 'OceanStudio - Minecraft'}
            {activeProject === 'ucave' && (t.projects.other.ucave.title || 'uCave')}
          </h3>
          <button
            onClick={closeModal}
            className="ml-2 w-10 h-10 text-gray-400 hover:text-white bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
            aria-label="Закрыть модалку"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
        {/* Статус */}
        <div className="px-4 pb-2 flex gap-2 justify-center">
          {activeProject === 'robinMain' && <span className="px-3 py-1 bg-green-500/20 rounded-full text-xs text-green-400">{t.projects.status.active}</span>}
          {activeProject === 'robinStaff' && <span className="px-3 py-1 bg-green-500/20 rounded-full text-xs text-green-400">{t.projects.status.active}</span>}
          {activeProject === 'robinCards' && <span className="px-3 py-1 bg-yellow-500/20 rounded-full text-xs text-yellow-400">{t.projects.status.frozen}</span>}
          {activeProject === 'standoffer' && <span className="px-3 py-1 bg-green-500/20 rounded-full text-xs text-green-400">{t.projects.status.active}</span>}
          {activeProject === 'grisha' && <span className="px-3 py-1 bg-green-500/20 rounded-full text-xs text-green-400">{t.projects.status.active}</span>}
          {activeProject === 'velyateammates' && <span className="px-3 py-1 bg-green-500/20 rounded-full text-xs text-green-400">{t.projects.status.active}</span>}
          {activeProject === 'robinanonim' && <span className="px-3 py-1 bg-green-500/20 rounded-full text-xs text-green-400">{t.projects.status.active}</span>}
          {activeProject === 'oceanstudio' && <span className="px-3 py-1 bg-red-500/20 rounded-full text-xs text-red-400">{t.projects.status.closed}</span>}
          {activeProject === 'ucave' && <span className="px-3 py-1 bg-red-500/20 rounded-full text-xs text-red-400">{t.projects.other.ucave.status}</span>}
        </div>
        {/* Контент и галерея */}
        <div className="flex-1 min-h-0 overflow-y-auto px-4 pb-4 space-y-4">
          {details[activeProject]}
          {/* Галерея */}
          {!(activeProject === 'ucave' || activeProject === 'oceanstudio') && (
            <div>
              <h4 className="text-base font-bold mb-2">{t.projects.modal.screenshots}</h4>
              <div className="flex gap-3 overflow-x-auto pb-2">
                {projectImages[activeProject as keyof typeof projectImages]?.map((image: string, index: number) => (
                  <motion.div
                    key={image}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative min-w-[140px] max-w-[80vw] h-24 sm:h-28 cursor-pointer overflow-hidden rounded-lg bg-black/20 shadow-lg flex-shrink-0"
                    onClick={() => handleSetImage(image)}
                  >
                    <Image
                      src={image}
                      alt={`Скриншот ${index + 1}`}
                      width={160}
                      height={90}
                      priority={index === 0}
                      className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                      quality={100}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default MobileProjectModal; 