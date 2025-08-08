import React, { useEffect, useState } from 'react';
import DesktopProjectModal from './DesktopProjectModal';
import MobileProjectModal from './MobileProjectModal';

type ProjectModalProps = {
  activeProject: string;
  t: typeof import('../../../translations').translations['ru'];
  projectImages: Record<string, string[]>;
  activeImage: string | null;
  setActiveImage: (img: string | null) => void;
  isImageZoomed: boolean;
  setIsImageZoomed: (zoom: boolean) => void;
  closeModal: () => void;
  handleSetImage: (img: string | null) => void;
};

const useIsMobile = (breakpoint = 768) => {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < breakpoint);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, [breakpoint]);
  return isMobile;
};

const ProjectModal: React.FC<ProjectModalProps> = (props) => {
  const isMobile = useIsMobile();
  return isMobile
    ? <MobileProjectModal {...props} />
    : <DesktopProjectModal {...props} />;
};

export default ProjectModal; 