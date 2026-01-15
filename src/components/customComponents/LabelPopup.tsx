import React, { useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/api/store";
import { updateLabelPopup } from "@/api/slices/uiSlice";

const TailIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    width="15"
    height="15"
    viewBox="0 0 15 15"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M0 0L15 0L15 15L0 0Z" />
  </svg>
);

const LabelBgIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    width="100"
    height="40"
    viewBox="0 0 100 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M0 10C0 4.47715 4.47715 0 10 0H90C95.5228 0 100 4.47715 100 10V25C100 30.5228 95.5228 35 90 35H55L50 40L45 35H10C4.47715 35 0 30.5228 0 25V10Z"
      fill="#0A0A0A"
    />
  </svg>
);

const LabelPopup: React.FC = () => {
  const labelPopup = useSelector((state: RootState) => state.ui.labelPopup);
  const labelContainerRef = useRef<HTMLDivElement>(null);
  const dispatch = useDispatch();

  React.useEffect(() => {
    if (!labelPopup.visible) {
      dispatch(
        updateLabelPopup({
          visible: false,
          rightArrowHead: false,
          left: null,
          top: null,
          bottom: null,
          right: null,
          label: null,
        })
      );
    }
  }, [labelPopup.visible, dispatch]);

  const containerStyle: React.CSSProperties = {
    left: labelPopup.left ?? undefined,
    top: labelPopup.top ?? undefined,
    bottom: labelPopup.bottom ?? undefined,
    right: labelPopup.right ?? undefined,
  };

  return (
    <div 
      className={`
        ${labelPopup.visible 
          ? "opacity-100 transition-opacity duration-300 z-[99999999]" 
          : "opacity-0 transition-opacity duration-300 z-[99999999] pointer-events-none"
        }
      `}
    >
      {labelPopup.label && !labelPopup.upsideDown && (
        <div
          ref={labelContainerRef}
          className="absolute flex justify-center items-center h-7 font-['Quicksand'] text-[10px] tracking-[3px] transition-all duration-300 bg-transparent text-black outline-none group hover:bg-black"
          style={containerStyle}
        >
          <span
            className={`
              transition-all duration-300 bg-[#0A0A0A] text-white p-2 min-w-[25px] 
              tracking-normal text-left
              ${labelPopup.rightArrowHead 
                ? "rounded-tl rounded-tr rounded-br-none rounded-bl" 
                : "rounded"
              }
            `}
          >
            {labelPopup.label}
          </span>
          <TailIcon
            className={`
              absolute h-[15px] text-[#0A0A0A]
              ${labelPopup.rightArrowHead 
                ? "right-[-2px] left-auto -scale-x-100 rotate-180 -translate-x-1/2 bottom-[-14px]" 
                : "-scale-x-100 rotate-180 translate-x-[-50%] bottom-[-14px] left-1/2"
              }
            `}
          />
        </div>
      )}

      {labelPopup.label && labelPopup.upsideDown && (
        <div
          ref={labelContainerRef}
          className="absolute flex justify-center items-center h-7 font-['Quicksand'] text-[10px] tracking-[3px] transition-all duration-300 bg-transparent text-black outline-none"
          style={containerStyle}
        >
          <LabelBgIcon className="absolute top-[-10px] left-1/2 -translate-x-1/2" />
          <span
            className={`
              transition-all duration-300 bg-transparent text-white p-2 min-w-[25px] 
              tracking-normal text-left rounded z-[99999999]
              ${labelPopup.rightArrowHead ? "rounded-tr-none" : ""}
            `}
          >
            {labelPopup.label}
          </span>
        </div>
      )}
    </div>
  );
};

export default LabelPopup;