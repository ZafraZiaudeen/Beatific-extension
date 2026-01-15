import React from "react";

interface LearnPopupProps {
  text?: string;
  visible: boolean;
  title?: string;
  top?: number;
  left?: number;
  right?: number;
  bottom?: number;
  bottomArrowHead?: boolean;
}

const LearnPopup: React.FC<LearnPopupProps> = ({ visible }) => {
  if (!visible) return null;

  return (
    <div className="fixed z-[9999]">
      {/* Learn popup component to be implemented */}
    </div>
  );
};

export default LearnPopup;