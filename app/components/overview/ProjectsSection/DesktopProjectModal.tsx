import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { getProjectDetails } from './projectDetails';

type DesktopProjectModalProps = {
  activeProject: string;
  t: typeof import('../../../translations').translations['ru'];
  projectImages: Record<string, string[]>;
  closeModal: () => void;
  handleSetImage: (img: string | null) => void;
};

const DesktopProjectModal: React.FC<DesktopProjectModalProps> = ({
  activeProject,
  t,
  projectImages,
  closeModal,
  handleSetImage,
}) => {
  const details: Record<string, React.ReactNode> = getProjectDetails(t);
  return (
    <motion.div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={closeModal}
    >
      <motion.div
        initial={{ scale: 0.97, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.97, opacity: 0 }}
        className="bg-[#0a0a0a] rounded-2xl p-8 max-w-3xl border border-white/10 my-8 relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={closeModal}
          className="absolute right-4 top-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-gray-400 hover:text-white transition-colors w-10 h-10 flex items-center justify-center z-10"
          aria-label="Закрыть модалку"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-8 mt-6">
          {/* Левая колонка: Описание и списки */}
          <div className="space-y-6 min-w-0">
            {details[activeProject]}
          </div>
          {/* Правая колонка: Скриншоты */}
          {!(activeProject === 'ucave' || activeProject === 'oceanstudio') && (
            <div className="overflow-y-auto max-h-[70vh] w-80 flex flex-col gap-4">
              <h4 className="text-xl font-bold mb-4 sticky top-0 bg-[#0a0a0a] py-2 z-10">{t.projects.modal.screenshots}</h4>
              {projectImages[activeProject as keyof typeof projectImages]?.map((image, index) => (
                <motion.div
                  key={image}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative min-h-[75px] cursor-pointer overflow-hidden rounded-lg bg-black/20"
                  onClick={() => handleSetImage(image)}
                >
                  <div className="aspect-video w-full h-full flex items-center justify-center">
                    <Image
                      src={image}
                      alt={`Скриншот ${index + 1}`}
                      width={320}
                      height={180}
                      priority={index === 0}
                      className="object-contain w-full h-full hover:scale-105 transition-transform duration-300"
                      quality={100}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default DesktopProjectModal; 