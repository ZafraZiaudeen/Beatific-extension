import React from "react";

interface PopupBalloonProps {
  title: string;
  description: string;
  previous?: boolean;
  next?: boolean;
  top?: number | string;
  left?: number | string;
  bottom?: number | string;
  onNext?: () => void;
  onPrevious?: () => void;
  visible: boolean;
  nextBtnLabel?: string;
  id?: string;
  setFirstTime?: () => void;
  setProgressBarVisible?: (visible: boolean) => void;
  labelEnabled?: boolean;
}

const PopupBalloon: React.FC<PopupBalloonProps> = ({
  title,
  description,
  previous = false,
  next = true,
  top = "auto",
  left = "auto",
  bottom,
  onNext,
  onPrevious,
  visible,
  nextBtnLabel,
  id,
  setFirstTime,
  setProgressBarVisible,
  labelEnabled = true,
}) => {
  const handleSkipButton = () => {
    if (setProgressBarVisible) {
      setProgressBarVisible(true);
    }
    if (setFirstTime) {
      setFirstTime();
    }
    localStorage.setItem("firstTime", "false");
  };

  const balloonStyle: React.CSSProperties = {
    top: bottom ? "auto" : top,
    bottom: bottom,
    left: left,
    display: visible ? "flex" : "none",
  };

  return (
    <div
      className={`
        fixed flex flex-col gap-4 bg-[#141313f2] text-white p-6 rounded-xl
        shadow-[0px_10px_37px_0px_rgba(53,54,54,0.36)] z-[9999]
        min-w-[280px] max-w-[320px] animate-fade-in-right
        ${!labelEnabled ? "pt-4" : ""}
      `}
      style={balloonStyle}
      id={id}
    >
      <button
        className="absolute top-3 right-3 text-[10px] text-[#7c7c7c] hover:text-white transition-colors uppercase tracking-wider"
        onClick={handleSkipButton()}
      >
        Skip All
      </button>

      {labelEnabled && (
        <span className="text-[10px] text-[#7c7c7c] uppercase tracking-[3px] mb-1">
          How it works
        </span>
      )}

      <div className="text-base font-['Quicksand'] font-medium">
        {title}
      </div>

      <div className="w-full h-px bg-[#3a3a3a]" />

      <div className="text-sm text-[#9a9a9a] font-['Quicksand'] leading-relaxed">
        {description}
      </div>

      <div className="flex justify-between items-center mt-2">
        {previous ? (
          <button
            className="
              px-4 py-2 text-xs font-['Quicksand'] text-white 
              bg-transparent border border-[#4a4a4a] rounded-full
              hover:bg-[#2a2a2a] transition-colors previousBtn
            "
            onClick={onPrevious}
          >
            Previous
          </button>
        ) : (
          <div />
        )}

        {next && (
          <button
            className="
              px-4 py-2 text-xs font-['Quicksand'] text-white 
              bg-gradient-to-r from-[#469ee7] to-[#d855f9] rounded-full
              hover:opacity-90 transition-opacity
            "
            onClick={onNext}
          >
            {nextBtnLabel || "Next"}
          </button>
        )}
      </div>
    </div>
  );
};

export default PopupBalloon;
