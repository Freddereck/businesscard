import React from 'react';
import ExperienceTimeline from '../ExperienceTimeline';

type ExperienceSectionProps = {
  currentLang: 'ru' | 'en';
};

const ExperienceSection: React.FC<ExperienceSectionProps> = ({ currentLang }) => {
  return (
    <section id="experience" className="section">
      <ExperienceTimeline currentLang={currentLang} />
    </section>
  );
};

export default ExperienceSection; 