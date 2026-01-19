import React, { useState, useEffect, useRef } from 'react';

interface AnimatedSectionProps {
  show: boolean;
  children: React.ReactNode;
  animationDuration?: number;
}

export default function AnimatedSection({ 
  show, 
  children, 
  animationDuration = 200 
}: AnimatedSectionProps) {
  const [shouldRender, setShouldRender] = useState(show);
  const [isAnimating, setIsAnimating] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (show) {
      setShouldRender(true);
      setIsAnimating(true);
      
      const timer = setTimeout(() => {
        setIsAnimating(false);
      }, animationDuration);
      
      return () => clearTimeout(timer);
    } else {
      setIsAnimating(true);
      
      const timer = setTimeout(() => {
        setShouldRender(false);
        setIsAnimating(false);
      }, animationDuration);
      
      return () => clearTimeout(timer);
    }
  }, [show, animationDuration]);

  if (!shouldRender) return null;

  const animationClass = show 
    ? (isAnimating ? 'animate-scale-up-center' : '') 
    : 'animate-scale-out-center';

  return (
    <div 
      ref={elementRef}
      className={animationClass}
      style={{
        transformOrigin: 'center',
      }}
    >
      {children}
    </div>
  );
}
