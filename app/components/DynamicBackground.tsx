"use client";

import React from 'react';
import { useBackground } from '../context/BackgroundContext';
import BackgroundLightning from './BackgroundLightning';
import ParticlesBackground from './ParticlesBackground';

const DynamicBackground = () => {
  const { backgroundType } = useBackground();

  return (
    <>
      {backgroundType === 'lightning' && <BackgroundLightning />}
      {backgroundType === 'geometry' && <ParticlesBackground />}
    </>
  );
};

export default DynamicBackground; 