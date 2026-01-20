import React, { useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "@/api/store";
import { updateLabelPopup } from "@/slices/uiSlice";
import TailIcon from "@/assets/images/tailIcon.svg?react";
import LabelBgIcon from "@/assets/images/labelBgIcon.svg?react";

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
        ${
          labelPopup.visible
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
              ${
                labelPopup.rightArrowHead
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
              ${
                labelPopup.rightArrowHead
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
