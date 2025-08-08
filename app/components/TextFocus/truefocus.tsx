import { useEffect, useRef, useState, useMemo } from "react";
import { motion } from "framer-motion";
import "./focus.css";

interface TrueFocusProps {
  sentence?: string;
  manualMode?: boolean;
  blurAmount?: number;
  borderColor?: string;
  glowColor?: string;
  animationDuration?: number;
  pauseBetweenAnimations?: number;
}

interface FocusRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

const TrueFocus: React.FC<TrueFocusProps> = ({
  sentence = "True Focus",
  manualMode = false,
  blurAmount = 5,
  borderColor = "green",
  glowColor = "rgba(0, 255, 0, 0.6)",
  animationDuration = 0.5,
  pauseBetweenAnimations = 1,
}) => {
  // Используем useMemo для стабилизации массивов
  const { elements, focusableElements, focusableIndices } = useMemo(() => {
    const elements = sentence.split(/(\s+|\/)/).filter(element => element.trim() !== '');
    const focusableElements = elements.filter(element => element !== '/' && element.trim() !== '');
    const focusableIndices = elements
      .map((element, index) => ({ element, index }))
      .filter(({ element }) => element !== '/' && element.trim() !== '')
      .map(({ index }) => index);
    
    return { elements, focusableElements, focusableIndices };
  }, [sentence]);
  
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [lastActiveIndex, setLastActiveIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const wordRefs: React.MutableRefObject<(HTMLSpanElement | null)[]> = useRef(
    []
  );
  const [focusRect, setFocusRect] = useState<FocusRect>({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  });

  useEffect(() => {
    if (!manualMode) {
      const interval = setInterval(
        () => {
          setCurrentIndex((prev) => (prev + 1) % focusableElements.length);
        },
        (animationDuration + pauseBetweenAnimations) * 1000
      );

      return () => clearInterval(interval);
    }
  }, [manualMode, animationDuration, pauseBetweenAnimations, focusableElements.length]);

  useEffect(() => {
    if (currentIndex === null || currentIndex === -1) return;

    const actualIndex = focusableIndices[currentIndex];
    
    if (!wordRefs.current[actualIndex] || !containerRef.current) return;

    const parentRect = containerRef.current.getBoundingClientRect();
    const activeRect = wordRefs.current[actualIndex]!.getBoundingClientRect();

    setFocusRect({
      x: activeRect.left - parentRect.left,
      y: activeRect.top - parentRect.top,
      width: activeRect.width,
      height: activeRect.height,
    });
  }, [currentIndex, focusableIndices]);

  const handleMouseEnter = (index: number) => {
    if (manualMode) {
      setLastActiveIndex(index);
      setCurrentIndex(index);
    }
  };

  const handleMouseLeave = () => {
    if (manualMode) {
      setCurrentIndex(lastActiveIndex ?? 0);
    }
  };

  return (
    <div className="focus-container" ref={containerRef}>
      {elements.map((element, index) => {
        const isSlash = element === '/';
        const focusableIndex = focusableIndices.indexOf(index);
        const isActive = focusableIndex === currentIndex && !isSlash;
        
        return (
          <span
            key={index}
            ref={(el) => {
              if (el) {
                wordRefs.current[index] = el;
              }
            }}
            className={`focus-word ${manualMode ? "manual" : ""} ${
              isActive && !manualMode ? "active" : ""
            } ${isSlash ? "slash" : ""}`}
            style={
              {
                filter: isSlash 
                  ? 'blur(0px)' // Слэши всегда чёткие
                  : manualMode
                    ? isActive
                      ? `blur(0px)`
                      : `blur(${blurAmount}px)`
                    : isActive
                      ? `blur(0px)`
                      : `blur(${blurAmount}px)`,
                transition: `filter ${animationDuration}s ease`,
                "--border-color": borderColor,
                "--glow-color": glowColor,
                color: isSlash ? '#8b5cf6' : 'inherit', // Слэши фиолетовые
                fontSize: isSlash ? '0.8em' : 'inherit', // Слэши меньше
              } as React.CSSProperties
            }
            onMouseEnter={() => !isSlash && handleMouseEnter(focusableIndex)}
            onMouseLeave={!isSlash ? handleMouseLeave : undefined}
          >
            {element}
          </span>
        );
      })}

      <motion.div
        className="focus-frame"
        animate={{
          x: focusRect.x,
          y: focusRect.y,
          width: focusRect.width,
          height: focusRect.height,
          opacity: currentIndex >= 0 ? 1 : 0,
        }}
        transition={{
          duration: animationDuration,
        }}
        style={
          {
            "--border-color": borderColor,
            "--glow-color": glowColor,
          } as React.CSSProperties
        }
      >
        <span className="corner top-left"></span>
        <span className="corner top-right"></span>
        <span className="corner bottom-left"></span>
        <span className="corner bottom-right"></span>
      </motion.div>
    </div>
  );
};

export default TrueFocus;
