'use client';

import { useEffect, useRef } from 'react';

interface PlaceholderImageProps {
  width?: number;
  height?: number;
  text?: string;
  gradient?: [string, string];
}

const PlaceholderImage = ({
  width = 1280,
  height = 720,
  text = 'Скриншот будет добавлен позже',
  gradient: gradientColors = ['#1a1a1a', '#2a2a2a']
}: PlaceholderImageProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Создаем градиент
    const gradientFill = ctx.createLinearGradient(0, 0, width, height);
    gradientFill.addColorStop(0, gradientColors[0]);
    gradientFill.addColorStop(1, gradientColors[1]);

    // Заполняем фон
    ctx.fillStyle = gradientFill;
    ctx.fillRect(0, 0, width, height);

    // Добавляем текст
    ctx.fillStyle = '#ffffff';
    ctx.font = '32px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, width / 2, height / 2);

    // Добавляем рамку
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, width - 20, height - 20);
  }, [width, height, text, gradientColors]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      className="w-full h-full object-cover"
    />
  );
};

export default PlaceholderImage; 