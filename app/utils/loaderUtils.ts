// Утилиты для управления состоянием загрузки

export interface LoaderConfig {
  showOnFirstVisit: boolean;
  showAfterDays: number;
  showOnRefresh: boolean;
  showOnNetworkSlow: boolean;
  minLoadTime: number;
  maxLoadTime: number;
}

export const defaultLoaderConfig: LoaderConfig = {
  showOnFirstVisit: true,
  showAfterDays: 1, // Показывать после 1 дня отсутствия
  showOnRefresh: false, // Не показывать при обновлении страницы
  showOnNetworkSlow: true, // Показывать при медленном интернете
  minLoadTime: 2000, // Минимальное время показа (2 сек)
  maxLoadTime: 5000, // Максимальное время показа (5 сек)
};

export const checkIfShouldShowLoader = (config: LoaderConfig = defaultLoaderConfig): boolean => {
  const lastVisit = localStorage.getItem('lastVisit');
  const currentTime = Date.now();
  const daysInMs = config.showAfterDays * 24 * 60 * 60 * 1000;
  
  // Первое посещение
  if (!lastVisit && config.showOnFirstVisit) {
    localStorage.setItem('lastVisit', currentTime.toString());
    return true;
  }
  
  // Проверяем время с последнего посещения
  if (lastVisit) {
    const timeSinceLastVisit = currentTime - parseInt(lastVisit);
    
    if (timeSinceLastVisit > daysInMs) {
      localStorage.setItem('lastVisit', currentTime.toString());
      return true;
    }
  }
  
  // Проверяем, это обновление страницы или новый визит
  if (!config.showOnRefresh) {
    const navigationType = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    if (navigationType?.type === 'reload') {
      return false;
    }
  }
  
  // Проверяем скорость сети (если доступно)
  if (config.showOnNetworkSlow && 'connection' in navigator) {
    const connection = (navigator as unknown as { connection?: { effectiveType?: string } }).connection;
    if (connection && connection.effectiveType === 'slow-2g') {
      return true;
    }
  }
  
  return false;
};

export const getLoaderDuration = (config: LoaderConfig = defaultLoaderConfig): number => {
  const baseTime = Math.random() * (config.maxLoadTime - config.minLoadTime) + config.minLoadTime;
  
  // Учитываем скорость сети
  if ('connection' in navigator) {
    const connection = (navigator as unknown as { connection?: { effectiveType?: string } }).connection;
    if (connection) {
      switch (connection.effectiveType) {
        case 'slow-2g':
          return baseTime * 1.5;
        case '2g':
          return baseTime * 1.2;
        case '3g':
          return baseTime * 1.1;
        case '4g':
          return baseTime;
        default:
          return baseTime;
      }
    }
  }
  
  return baseTime;
};

export const clearLoaderHistory = (): void => {
  localStorage.removeItem('lastVisit');
};

export const setLoaderHistory = (): void => {
  localStorage.setItem('lastVisit', Date.now().toString());
}; 