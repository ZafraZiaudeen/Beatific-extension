import React from "react";

interface RelaxSoundsProps {
  buttonFaded: boolean;
}

const RelaxSounds: React.FC<RelaxSoundsProps> = ({ buttonFaded }) => {
  return (
    <div
      className={`fixed bottom-4 left-4 transition-opacity duration-300 ${
        buttonFaded ? "opacity-30" : "opacity-100"
      }`}
    >
      {/* Relax sounds component to be implemented */}
    </div>
  );
};

export default RelaxSounds;