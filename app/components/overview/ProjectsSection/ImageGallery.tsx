import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

type ImageGalleryProps = {
  images: string[];
  activeImage: string | null;
  isImageZoomed: boolean;
  setIsImageZoomed: (zoom: boolean) => void;
  handleSetImage: (img: string | null) => void;
  projectName: string;
};

const ImageGallery: React.FC<ImageGalleryProps> = ({
  images,
  activeImage,
  isImageZoomed,
  setIsImageZoomed,
  handleSetImage,
  projectName,
}) => {
  if (!activeImage) return null;
  const currentIndex = images.indexOf(activeImage);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[60] flex items-center justify-center p-4"
      onClick={() => handleSetImage(null)}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className={`relative w-full h-full flex items-center justify-center transition-all duration-300 ${isImageZoomed ? '' : 'p-4'}`}
        onClick={e => e.stopPropagation()}
      >
        {/* Кнопка закрытия */}
        <button
          onClick={() => handleSetImage(null)}
          className="absolute top-4 right-4 text-white/80 hover:text-white z-10 bg-black/50 rounded-full p-2"
          aria-label="Закрыть галерею"
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
        {/* Кнопка назад */}
        <button
          onClick={e => {
            e.stopPropagation();
            if (currentIndex > 0) handleSetImage(images[currentIndex - 1]);
          }}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white z-10 bg-black/50 rounded-full p-2"
          aria-label="Предыдущее изображение"
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6"><path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
        {/* Кнопка вперед */}
        <button
          onClick={e => {
            e.stopPropagation();
            if (currentIndex < images.length - 1) handleSetImage(images[currentIndex + 1]);
          }}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white z-10 bg-black/50 rounded-full p-2"
          aria-label="Следующее изображение"
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6"><path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
        {/* Само изображение */}
        <div
          className={`relative cursor-zoom-${isImageZoomed ? 'out' : 'in'} transition-transform duration-300 ${isImageZoomed ? 'scale-100' : 'scale-100'}`}
          onClick={e => {
            e.stopPropagation();
            setIsImageZoomed(!isImageZoomed);
          }}
          aria-label={isImageZoomed ? 'Уменьшить изображение' : 'Увеличить изображение'}
        >
          <Image
            src={activeImage}
            alt={`Скриншот ${projectName}`}
            width={1920}
            height={1080}
            className={`object-contain rounded-lg transition-all duration-300 ${isImageZoomed ? 'max-w-[85vw] max-h-[85vh]' : 'max-w-[65vw] max-h-[65vh]'}`}
            quality={100}
            priority
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ImageGallery; 