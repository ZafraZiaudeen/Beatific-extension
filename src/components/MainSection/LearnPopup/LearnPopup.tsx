import React, { useCallback, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/api/store";
import { updateLearnerPopup } from "@/api/slices/uiSlice";

const QuestionMarkIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
    <path
      d="M12 17V17.01M12 14C12 11 15 11 15 9C15 7.5 13.68 6 12 6C10.52 6 9.4 6.93 9 8"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TailIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M0 0L20 0L20 20L0 0Z" />
  </svg>
);

interface LearnPopupProps {
  customStyle?: React.CSSProperties;
  text?: string;
  visible: boolean;
  top?: number | null;
  left?: number | null;
  right?: number | null;
  bottom?: number | null;
  bottomArrowHead?: boolean;
  title?: string;
}

const LearnPopup: React.FC<LearnPopupProps> = ({
  customStyle,
  text,
  visible,
  top,
  left,
  right,
  bottom,
  bottomArrowHead,
  title,
}) => {
  const popupRef = useRef<HTMLDivElement>(null);
  const dispatch = useDispatch();
  
  const plannerState = useSelector((state: RootState) => state.ui.planner);
  const learnerPopupState = useSelector((state: RootState) => state.ui.learnerPopup);

  const isVisible = visible && plannerState.visible && learnerPopupState.popupVisible;

  const handleClose = useCallback((e?: React.MouseEvent) => {
    e?.preventDefault();
    dispatch(updateLearnerPopup({ popupVisible: false, section: null }));
  }, [dispatch]);

  if (!isVisible) return null;

  const popupStyle: React.CSSProperties = {
    ...customStyle,
    top: top ? top + 10 : "auto",
    bottom: bottom ?? "auto",
    left: left ?? "auto",
    right: right ?? "auto",
  };

  return (
    <div
      ref={popupRef}
      id="popupItem"
      onClick={handleClose}
      className={`
        fixed w-[216px] bg-black p-4 flex flex-col justify-center items-center gap-4
        z-[9999] transition-all duration-300
        ${bottomArrowHead ? "rounded-tl-[10px] rounded-tr-none rounded-br-[10px] rounded-bl-[10px]" : "rounded-tl-[10px] rounded-tr-[10px] rounded-br-none rounded-bl-[10px]"}
        ${isAnimatingOut ? "animate-scale-out-br opacity-0 scale-95" : "animate-scale-up-br"}
      `}
      style={popupStyle}
    >
      <QuestionMarkIcon className="w-6 h-6 text-white" />
      
      <span 
        className="text-white text-xs font-['Quicksand'] tracking-normal"
        id="popupItem"
      >
        {title || "LEARN MORE"}
      </span>
      
      <span 
        className="text-[#9a9a9a] text-xs font-['Quicksand'] tracking-normal pb-6 text-center"
        id="popupItem"
      >
        {text}
      </span>

      <TailIcon 
        className={`
          absolute w-5 h-5 text-black
          ${bottomArrowHead 
            ? "top-[-20px] right-0 rotate-180" 
            : "bottom-[-20px] right-0"
          }
        `}
      />
    </div>
  );
};

export default LearnPopup;