"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface RobinLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const RobinLogo: React.FC<RobinLogoProps> = ({ 
  className = '', 
  size = 'md' 
}) => {
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    xl: 'w-32 h-32'
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className={`relative ${sizeClasses[size]} ${className}`}
    >
      {/* Градиентная рамка */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-0.5">
        <div className="w-full h-full bg-black rounded-2xl overflow-hidden">
          {/* Обрезанное изображение */}
          <div className="relative w-full h-full">
            <Image
              src="/robin.jpg"
              alt="Robin Logo"
              fill
              className="object-cover"
              style={{
                clipPath: 'polygon(15% 0%, 85% 0%, 100% 15%, 100% 85%, 85% 100%, 15% 100%, 0% 85%, 0% 15%)'
              }}
            />
            
            {/* Дополнительная обрезка для более мягких углов */}
            <div 
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(45deg, transparent 0%, transparent 15%, rgba(0,0,0,0.1) 20%, transparent 25%)',
                clipPath: 'polygon(15% 0%, 85% 0%, 100% 15%, 100% 85%, 85% 100%, 15% 100%, 0% 85%, 0% 15%)'
              }}
            />
          </div>
        </div>
      </div>
      
      {/* Свечение */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl"
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          clipPath: 'polygon(15% 0%, 85% 0%, 100% 15%, 100% 85%, 85% 100%, 15% 100%, 0% 85%, 0% 15%)'
        }}
      />
    </motion.div>
  );
};

export default RobinLogo; 