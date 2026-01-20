import React, { useCallback, useState } from "react";

interface AnimatedSectionProps {
  isVisible: boolean;
  children: React.ReactNode;
  className?: string;
  duration?: number;
}

const AnimatedSection: React.FC<AnimatedSectionProps> = ({
  isVisible,
  children,
  className = "",
  duration = 300,
}) => {
  const [shouldRender, setShouldRender] = useState(isVisible);
  
  if (isVisible && !shouldRender) {
    setShouldRender(true);
  }

  const handleTransitionEnd = useCallback((e: React.TransitionEvent) => {
    if (e.propertyName === 'opacity' && !isVisible) {
      setShouldRender(false);
    }
  }, [isVisible]);

  if (!shouldRender) {
    return null;
  }

  const animationStyles: React.CSSProperties = {
    transition: `opacity ${duration}ms cubic-bezier(0.4, 0, 0.2, 1), 
                 transform ${duration}ms cubic-bezier(0.4, 0, 0.2, 1),
                 max-height ${duration}ms cubic-bezier(0.4, 0, 0.2, 1),
                 margin ${duration}ms cubic-bezier(0.4, 0, 0.2, 1),
                 padding ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)`,
    transformOrigin: "top center",
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? "translateY(0) scaleY(1)" : "translateY(-10px) scaleY(0.95)",
    maxHeight: isVisible ? "2000px" : "0px",
    marginTop: isVisible ? undefined : "0px",
    marginBottom: isVisible ? undefined : "0px",
    paddingTop: isVisible ? undefined : "0px",
    paddingBottom: isVisible ? undefined : "0px",
    overflow: "hidden",
  };

  return (
    <div 
      className={className} 
      style={animationStyles}
      onTransitionEnd={handleTransitionEnd}
    >
      {children}
    </div>
  );
};

export default AnimatedSection;
