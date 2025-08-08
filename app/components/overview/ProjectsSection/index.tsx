import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import ImageGallery from './ImageGallery';
import { useBackground } from '../../../context/BackgroundContext';

type ProjectsSectionProps = {
  t: typeof import('../../../translations').translations['ru'];
  currentLang: 'ru' | 'en';
  activeTab: string;
  setActiveTab: (tab: string) => void;
  activeProject: string | null;
  setActiveProject: (project: string | null) => void;
  projectImages: Record<string, string[]>;
  activeImage: string | null;
  setActiveImage: (img: string | null) => void;
  isImageZoomed: boolean;
  setIsImageZoomed: (zoom: boolean) => void;
};

const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  t,
  currentLang,
  activeTab,
  setActiveTab,
  activeProject,
  setActiveProject,
  projectImages,
  activeImage,
  setActiveImage,
  isImageZoomed,
  setIsImageZoomed,
}) => {
  const { backgroundType } = useBackground();
  const isLightningTheme = backgroundType === 'lightning';
  // Обработчик для открытия модалки
  const handleProjectClick = (projectId: string) => {
    if (projectId) setActiveProject(projectId);
  };
  // Обработчик для смены изображения
  const handleSetImage = (img: string | null) => {
    setActiveImage(img);
    setIsImageZoomed(false);
  };
  // Закрытие модалки
  const closeModal = () => {
    setActiveProject(null);
    setActiveImage(null);
    setIsImageZoomed(false);
  };

  return (
    <section id="projects" className="section">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-purple-500 to-pink-500 text-transparent bg-clip-text"
        >
          {t.projects.title}
        </motion.h2>

        <div className="flex justify-center mb-4">
          <div className="bg-purple-500/20 backdrop-blur-lg rounded-lg p-4 text-center">
            <p className="text-gray-300">{t.projects.clickHint}</p>
          </div>
        </div>

        <div className="flex justify-center mb-12">
          <div className={`backdrop-blur-lg rounded-full p-1 flex ${
            isLightningTheme ? 'bg-gray-600/20' : 'bg-white/5'
          }`}>
            <button
              onClick={() => setActiveTab('discord')}
              className={`px-6 py-2 rounded-full transition-colors ${
                activeTab === 'discord' 
                  ? (isLightningTheme ? 'bg-gray-700 text-white' : 'bg-purple-600 text-white')
                  : (isLightningTheme ? 'text-gray-400 hover:text-gray-300' : 'text-gray-300 hover:text-white')
              }`}
            >
              {t.projects.categories.discord}
            </button>
            <button
              onClick={() => setActiveTab('telegram')}
              className={`px-6 py-2 rounded-full transition-colors ${
                activeTab === 'telegram' 
                  ? (isLightningTheme ? 'bg-gray-700 text-white' : 'bg-purple-600 text-white')
                  : (isLightningTheme ? 'text-gray-400 hover:text-gray-300' : 'text-gray-300 hover:text-white')
              }`}
            >
              {t.projects.categories.telegram}
            </button>
            <button
              onClick={() => setActiveTab('other')}
              className={`px-6 py-2 rounded-full transition-colors ${
                activeTab === 'other' 
                  ? (isLightningTheme ? 'bg-gray-700 text-white' : 'bg-purple-600 text-white')
                  : (isLightningTheme ? 'text-gray-400 hover:text-gray-300' : 'text-gray-300 hover:text-white')
              }`}
            >
              {t.projects.categories.other}
            </button>
          </div>
        </div>

        {/* Discord проекты */}
        {activeTab === 'discord' && (
          <>
            {/* Плашка VELYAmedia */}
            <div className="mb-8 p-4 bg-gradient-to-r from-purple-500/20 to-blue-500/20 backdrop-blur-lg rounded-xl border border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-purple-400">
                    <path d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.09.09 0 00-.07.03c-.18.33-.39.76-.53 1.09a16.09 16.09 0 00-4.8 0c-.14-.34-.35-.76-.54-1.09-.01-.02-.04-.03-.07-.03-1.5.26-2.93.71-4.27 1.33-.01 0-.02.01-.03.02-2.72 4.07-3.47 8.03-3.1 11.95 0 .02.01.04.03.05 1.8 1.32 3.53 2.12 5.24 2.65.03.01.06 0 .07-.02.4-.55.76-1.13 1.07-1.74.02-.04 0-.08-.04-.09-.57-.22-1.11-.48-1.64-.78-.04-.02-.04-.08-.01-.11.11-.08.22-.17.33-.25.02-.02.05-.02.07-.01 3.44 1.57 7.15 1.57 10.55 0 .02-.01.05-.01.07.01.11.09.22.17.33.26.04.03.04.09-.01.11-.52.31-1.07.56-1.64.78-.04.01-.05.06-.04.09.32.61.68 1.19 1.07 1.74.03.02.06.03.09.02 1.72-.53 3.45-1.33 5.25-2.65.02-.01.03-.03.03-.05.44-4.53-.73-8.46-3.1-11.95-.01-.01-.02-.02-.04-.02z" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{t.projects.velyamediaTitle}</h3>
                  <p className="text-sm text-gray-300">{t.projects.velyamediaSubtitle}</p>
                </div>
              </div>
            </div>
            {/* Основные проекты VELYAmedia */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <ProjectCard
                title="RobinMain"
                description={t.projects.descriptions.robinMain}
                tags={[t.projects.tags.economy, t.projects.tags.profiles, t.projects.tags.tickets]}
                status={{ text: t.projects.status.active, colorClass: 'bg-green-500/20 text-green-400' }}
                icon={<svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-purple-400"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" stroke="currentColor" strokeWidth="2"/></svg>}
                onClick={() => handleProjectClick('robinMain')}
              />
              <ProjectCard
                title="RobinStaff"
                description={t.projects.descriptions.robinStaff}
                tags={[t.projects.tags.moderation, t.projects.tags.recruitment, t.projects.tags.statistics]}
                status={{ text: t.projects.status.active, colorClass: 'bg-green-500/20 text-green-400' }}
                icon={<svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-blue-400"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" stroke="currentColor" strokeWidth="2"/></svg>}
                onClick={() => handleProjectClick('robinStaff')}
              />
              <ProjectCard
                title="RobinCards"
                description={t.projects.descriptions.robinCards}
                tags={[t.projects.tags.cards, t.projects.tags.clans, t.projects.tags.combat]}
                status={{ text: t.projects.status.frozen, colorClass: 'bg-yellow-500/20 text-yellow-400' }}
                icon={<svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-green-400"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm0 2v12h16V6H4zm8 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3z" stroke="currentColor" strokeWidth="2"/></svg>}
                onClick={() => handleProjectClick('robinCards')}
              />
            </div>
            {/* Плашка Остальные боты */}
            <div className="mt-12 mb-8 p-4 bg-gradient-to-r from-blue-500/20 to-green-500/20 backdrop-blur-lg rounded-xl border border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-blue-400">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" stroke="currentColor" strokeWidth="2"/></svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{t.projects.otherBotsTitle}</h3>
                  <p className="text-sm text-gray-300">{t.projects.otherBotsSubtitle}</p>
                </div>
              </div>
            </div>
            {/* Остальные боты */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <ProjectCard
                title="Главный Стандоффер"
                description={t.projects.descriptions.standoffer}
                tags={[t.projects.tags.forums, t.projects.tags.practices, t.projects.tags.duels]}
                status={{ text: t.projects.status.active, colorClass: 'bg-green-500/20 text-green-400' }}
                icon={<svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-orange-400"><path d="M21 6H3c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-10 7H8v3H6v-3H3v-2h3V8h2v3h3v2zm4.5 2c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm4-3c-.83 0-1.5-.67-1.5-1.5S18.67 9 19.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" stroke="currentColor" strokeWidth="2"/></svg>}
                onClick={() => handleProjectClick('standoffer')}
              />
              <ProjectCard
                title="Гриша"
                description={t.projects.descriptions.grisha}
                tags={[t.projects.tags.webhooks, t.projects.tags.integrations]}
                status={{ text: t.projects.status.active, colorClass: 'bg-green-500/20 text-green-400' }}
                icon={<svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-pink-400"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14H6v-2h6v2zm4-4H6v-2h10v2zm0-4H6V7h10v2z" stroke="currentColor" strokeWidth="2"/></svg>}
                onClick={() => handleProjectClick('grisha')}
              />
            </div>
          </>
        )}

        {/* Telegram проекты */}
        {activeTab === 'telegram' && (
          <div className="grid md:grid-cols-2 gap-8">
            <ProjectCard
              title="@VelyaTeammates_bot"
              description={t.projects.descriptions.velyateammates}
              tags={[t.projects.tags.search, t.projects.tags.questionnaires]}
              status={{ text: t.projects.status.active, colorClass: 'bg-green-500/20 text-green-400' }}
              icon={<svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-purple-400"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" stroke="currentColor" strokeWidth="2"/></svg>}
              onClick={() => handleProjectClick('velyateammates')}
            />
            <ProjectCard
              title="@MDerickSU_Bot"
              description={t.projects.descriptions.robinanonim}
              tags={[t.projects.tags.anonymity, t.projects.tags.referral]}
              status={{ text: t.projects.status.active, colorClass: 'bg-green-500/20 text-green-400' }}
              icon={<svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-blue-400"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z" stroke="currentColor" strokeWidth="2"/></svg>}
              onClick={() => handleProjectClick('robinanonim')}
            />
          </div>
        )}

        {/* Другие проекты */}
        {activeTab === 'other' && (
          <div className="grid md:grid-cols-2 gap-8">
            <ProjectCard
              title={currentLang === 'ru' ? 'uCave - Медиа-проект' : 'uCave - Media Project'}
              description={currentLang === 'ru' ? 'Крупный медиа-проект в сфере Minecraft с собственной студией разработки, серверами и активным комьюнити. Проект успешно функционировал и развивался, но был закрыт по личным причинам.' : 'Major Minecraft media project with its own development studio, servers, and active community. The project operated successfully but was closed for personal reasons.'}
              tags={[currentLang === 'ru' ? 'Медиа' : 'Media', 'Minecraft', currentLang === 'ru' ? 'Разработка' : 'Development']}
              status={{ text: currentLang === 'ru' ? 'Ликвидирован' : 'Liquidated', colorClass: 'bg-red-500/20 text-red-400' }}
              icon={<Image src="/images/ucave-logo.png" alt="uCave Logo" width={48} height={48} className="rounded-lg" />}
              onClick={() => handleProjectClick('ucave')}
            />
            <ProjectCard
              title="OceanStudio - Minecraft"
              description={t.projects.descriptions.oceanstudio}
              tags={[t.projects.tags.development, t.projects.tags.minecraft]}
              status={{ text: t.projects.status.closed, colorClass: 'bg-red-500/20 text-red-400' }}
              icon={<span className="text-2xl">⛏️</span>}
              onClick={() => handleProjectClick('oceanstudio')}
            />
          </div>
        )}

        {/* Модальное окно с деталями проекта */}
        {activeProject && (
          <ProjectModal
            activeProject={activeProject}
            t={t}
            projectImages={projectImages}
            activeImage={activeImage}
            setActiveImage={handleSetImage}
            isImageZoomed={isImageZoomed}
            setIsImageZoomed={setIsImageZoomed}
            closeModal={closeModal}
            handleSetImage={handleSetImage}
          />
        )}

        {/* Галерея изображений */}
        {activeImage && (
          <ImageGallery
            images={projectImages[activeProject as keyof typeof projectImages] || []}
            activeImage={activeImage}
            isImageZoomed={isImageZoomed}
            setIsImageZoomed={setIsImageZoomed}
            handleSetImage={handleSetImage}
            projectName={activeProject || ''}
          />
        )}
      </div>
      {/* Декоративный элемент */}
      <motion.div
        animate={{ rotate: 360, scale: [1, 1.1, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute right-0 bottom-0 w-60 h-60 md:w-96 md:h-96 md:-right-48 md:-bottom-48 bg-purple-500/5 rounded-full blur-3xl"
      />
    </section>
  );
};

export default ProjectsSection; 