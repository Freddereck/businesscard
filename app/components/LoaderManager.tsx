"use client";

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBackground } from '../context/BackgroundContext';
import { checkIfShouldShowLoader, getLoaderDuration, defaultLoaderConfig } from '../utils/loaderUtils';
import Loader from './Loader';

interface LoaderManagerProps {
  children: React.ReactNode;
  config?: {
    showOnFirstVisit?: boolean;
    showAfterDays?: number;
    showOnRefresh?: boolean;
    showOnNetworkSlow?: boolean;
    minLoadTime?: number;
    maxLoadTime?: number;
  };
}

const LoaderManager: React.FC<LoaderManagerProps> = ({ 
  children, 
  config = {} 
}) => {
  const { isLoading, setIsLoading } = useBackground();
  const [shouldShowLoader, setShouldShowLoader] = useState(false);
  const [loaderDuration, setLoaderDuration] = useState(3000);

  useEffect(() => {
    // Объединяем конфигурацию
    const finalConfig = { ...defaultLoaderConfig, ...config };
    
    // Проверяем, нужно ли показывать Loader
    const shouldShow = checkIfShouldShowLoader(finalConfig);
    setShouldShowLoader(shouldShow);
    
    if (shouldShow) {
      // Получаем динамическую длительность загрузки
      const duration = getLoaderDuration(finalConfig);
      setLoaderDuration(duration);
    } else {
      // Не показываем Loader, сразу показываем контент
      setIsLoading(false);
    }
  }, [config, setIsLoading]);

  useEffect(() => {
    if (shouldShowLoader) {
      // Симулируем загрузку ресурсов только если нужно показать Loader
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, loaderDuration);

      return () => clearTimeout(timer);
    }
  }, [shouldShowLoader, loaderDuration, setIsLoading]);

  return (
    <>
      <AnimatePresence>
        {isLoading && shouldShowLoader && (
          <Loader 
            onLoadingComplete={() => setIsLoading(false)} 
          />
        )}
      </AnimatePresence>
      
      <motion.div
        initial={{ opacity: shouldShowLoader ? 0 : 1 }}
        animate={{ opacity: (isLoading && shouldShowLoader) ? 0 : 1 }}
        transition={{ duration: 0.5 }}
        style={{ 
          visibility: (isLoading && shouldShowLoader) ? 'hidden' : 'visible',
          height: (isLoading && shouldShowLoader) ? '100vh' : 'auto'
        }}
      >
        {children}
      </motion.div>
    </>
  );
};

export default LoaderManager; 