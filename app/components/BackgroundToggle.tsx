"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { useBackground } from '../context/BackgroundContext';

const BackgroundToggle = () => {
  const { backgroundType, toggleBackground } = useBackground();

  return (
    <motion.button
      onClick={toggleBackground}
      className="fixed top-4 right-4 z-[9999] p-3 bg-white/10 backdrop-blur-lg rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 group"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      title={backgroundType === 'lightning' ? 'Переключить на геометрию' : 'Переключить на молнию'}
    >
      <div className="relative w-6 h-6">
        {backgroundType === 'lightning' ? (
          // Иконка молнии
          <motion.svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-6 h-6 text-purple-400"
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ duration: 0.3 }}
          >
            <path d="M7 2v11h3v9l7-12h-4l4-8z"/>
          </motion.svg>
        ) : (
          // Иконка геометрии (сетка)
          <motion.svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-6 h-6 text-blue-400"
            initial={{ opacity: 0, rotate: 90 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ duration: 0.3 }}
          >
            <path d="M3 3h8v8H3V3zm0 10h8v8H3v-8zM13 3h8v8h-8V3zm0 10h8v8h-8v-8z"/>
          </motion.svg>
        )}
      </div>
      
      {/* Индикатор текущего фона */}
      <motion.div
        className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full"
        style={{
          backgroundColor: backgroundType === 'lightning' ? '#a855f7' : '#3b82f6'
        }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.2 }}
      />
    </motion.button>
  );
};

export default BackgroundToggle; 