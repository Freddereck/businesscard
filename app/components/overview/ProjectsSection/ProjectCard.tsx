import React from 'react';
import { motion } from 'framer-motion';

type ProjectCardProps = {
  title: string;
  description: string;
  tags: string[];
  status?: { text: string; colorClass: string };
  icon: React.ReactNode;
  onClick: () => void;
  className?: string;
};

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  tags,
  status,
  icon,
  onClick,
  className = '',
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    whileHover={{ y: -10 }}
    className={`bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 cursor-pointer relative ${className}`}
    onClick={onClick}
    tabIndex={0}
    aria-label={title}
    onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') onClick(); }}
  >
    {status && (
      <div className="absolute top-4 right-4">
        <span className={`px-3 py-1 rounded-full text-xs ${status.colorClass}`}>{status.text}</span>
      </div>
    )}
    <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-gray-400 mb-4">{description}</p>
    <div className="flex flex-wrap gap-2">
      {tags.map(tag => (
        <span key={tag} className="px-3 py-1 bg-purple-500/20 rounded-full text-xs">{tag}</span>
      ))}
    </div>
  </motion.div>
);

export default ProjectCard; 