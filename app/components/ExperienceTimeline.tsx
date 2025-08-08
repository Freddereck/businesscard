import { motion } from 'framer-motion';
import { FC } from 'react';
import { translations } from '../translations';

const accents = [
  {
    circle: 'bg-gradient-to-br from-purple-400 via-pink-400 to-red-400',
    border: 'border-purple-400/30 hover:border-pink-400/60',
    title: 'text-pink-300',
  },
  {
    circle: 'bg-gradient-to-br from-green-400 via-blue-400 to-teal-500',
    border: 'border-green-400/30 hover:border-blue-400/60',
    title: 'text-green-300',
  },
  {
    circle: 'bg-gradient-to-br from-yellow-400 via-orange-400 to-yellow-600',
    border: 'border-yellow-400/30 hover:border-yellow-400/60',
    title: 'text-yellow-300',
  },
];

interface ExperienceTimelineProps {
  currentLang: 'ru' | 'en';
}

interface TimelineSection {
  title: string;
  items: string[];
}

interface TimelineItem {
  title: string;
  role: string;
  period: string;
  description?: string;
  sections?: Record<string, TimelineSection>;
  items?: string[];
}

const timelineVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6, type: 'spring' }
  })
};

const ExperienceTimeline: FC<ExperienceTimelineProps> = ({ currentLang }) => {
  const exp = translations[currentLang].experience;
  const timeline = exp.timeline;
  // Собираем массив items в нужном порядке
  const items: TimelineItem[] = [timeline.velyamedia, timeline.minecraft, timeline.csgo];

  // Функция для рендера секций
  const renderSections = (item: TimelineItem): React.ReactNode => {
    if ('sections' in item && item.sections) {
      return (Object.values(item.sections) as TimelineSection[])
        .filter((section) => section && typeof section === 'object' && 'title' in section && 'items' in section)
        .map((section) => (
          <div key={section.title} className="mt-3">
            <div className={`text-sm md:text-base font-bold mb-1 text-purple-400`}>{section.title}</div>
            <ul className={`list-disc list-inside text-white/80 text-xs md:text-sm space-y-1 ml-3`}>
              {section.items.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ));
    }
    return null;
  };

  return (
    <section id="experience" className="relative py-10 px-2 sm:px-3 md:px-6 max-w-4xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 text-transparent bg-clip-text">
        {exp.title}
      </h2>
      <div className="relative border-l-2 border-purple-400/40 pl-8 sm:pl-4">
        {items.map((item, i) => (
          <motion.div
            key={item.title + item.period}
            className="mb-8 relative group"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            custom={i}
            variants={timelineVariants}
          >
            {/* Кружок таймлайна */}
            <span className={`absolute -left-6 top-2 w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 border-white shadow-lg group-hover:scale-110 transition-transform ${accents[i] ? accents[i].circle : accents[0].circle}`} aria-hidden="true" />
            <div className={`bg-white/10 backdrop-blur-md rounded-xl p-3 sm:p-4 md:p-6 shadow-lg transition-colors ${accents[i] ? accents[i].border : accents[0].border} border` }>
              <div className="flex flex-col items-center text-center gap-1 mb-3">
                <span className={`font-semibold text-lg md:text-xl ${accents[i] ? accents[i].title : accents[0].title}`}>{item.title}</span>
                <span className="font-semibold text-sm md:text-base text-white mt-1">{item.role}</span>
                <span className="text-xs md:text-sm text-white/60 mt-1">{item.period}</span>
              </div>
              {'description' in item && item.description && (
                <div className="text-white/80 text-xs md:text-sm mt-1 mb-1 text-center">{item.description}</div>
              )}
              {/* Секции, если есть */}
              {renderSections(item)}
              {/* Если есть items (например, для CS:GO Dev) */}
              {'items' in item && Array.isArray(item.items) && (item.items as string[]).length > 0 && (
                <ul className="list-disc list-inside text-white/80 text-xs md:text-sm space-y-1 ml-3 mt-3">
                  {(item.items as string[]).map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ExperienceTimeline; 