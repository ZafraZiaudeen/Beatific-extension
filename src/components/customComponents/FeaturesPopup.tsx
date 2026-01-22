import React, { useRef } from "react";
import { useSelector } from "react-redux";
import { useAppDispatch } from "@/api/hooks";
import type { RootState } from "@/api/store";
import { updateFeaturesPopup } from "@/slices/uiSlice";
import { updateUserMiscs } from "@/actions/authAction";

import SettingsIcon from "@/assets/images/settingsIcon.svg?react";
import MusicIcon from "@/assets/images/musicIcon.svg?react";
import ChatIcon from "@/assets/images/chatIcon.svg?react";
import PlannerIcon from "@/assets/images/plannerIcon.svg?react";
import NextIcon from "@/assets/images/nextIcon.svg?react";
import TailIcon from "@/assets/images/tailIcon.svg?react";

interface FeatureData {
  text: string;
  title: string;
  icon: React.ReactNode;
  left: number | null;
  bottom: number | null;
  top: number | null;
  right: number | null;
  arrowHeadRight: boolean;
}

interface FeaturesPopupProps {
  customStyle?: React.CSSProperties;
}

const FeaturesPopup: React.FC<FeaturesPopupProps> = ({ customStyle }) => {
  const popupRef = useRef<HTMLDivElement>(null);
  const dispatch = useAppDispatch();
  const featuresPopupState = useSelector((state: RootState) => state.ui.featuresPopup);
  const user = useSelector((state: RootState) => state.auth.user);

  const getData = (): FeatureData | null => {
    switch (featuresPopupState.step) {
      case 1:
        return {
          text: "Explore tutorials for guidance, fine-tune your planner and home settings, and keep your profile information up to date",
          title: "SETTINGS",
          icon: <SettingsIcon className="w-6 h-6 text-white" />,
          left: 32,
          bottom: 69,
          top: null,
          right: null,
          arrowHeadRight: false,
        };
      case 2:
        return {
          text: "Immerse yourself in a serene atmosphere with our selection of relaxation music, perfect for unwinding and finding tranquility.",
          title: "MUSIC",
          icon: <MusicIcon className="w-6 h-6 text-white" />,
          left: 81,
          bottom: 69,
          top: null,
          right: null,
          arrowHeadRight: false,
        };
      case 3:
        return {
          text: "Need assistance or have questions? Our friendly support team is here to help you 24/7. Click here to chat with us.",
          title: "CUSTOMER SUPPORT",
          icon: <ChatIcon className="w-6 h-6 text-white" />,
          left: 140,
          bottom: 69,
          top: null,
          right: null,
          arrowHeadRight: false,
        };
      case 4:
        return {
          text: "Click to open the planner",
          title: "PLANNER",
          icon: <PlannerIcon className="w-6 h-6 text-white" />,
          left: null,
          bottom: 69,
          top: null,
          right: 32,
          arrowHeadRight: true,
        };
      default:
        return null;
    }
  };

  const data = getData();

  const handleNextButton = () => {
    if (featuresPopupState.step === 4) return;
    if (popupRef.current) {
      popupRef.current.classList.remove("animate-fade-in");
      setTimeout(() => {
        popupRef.current?.classList.add("animate-fade-in");
        dispatch(updateFeaturesPopup({ step: featuresPopupState.step + 1 }));
      }, 100);
    } else {
      dispatch(updateFeaturesPopup({ step: featuresPopupState.step + 1 }));
    }
  };

  const handleBackButton = () => {
    if (featuresPopupState.step === 1) return;
    if (popupRef.current) {
      popupRef.current.classList.remove("animate-fade-in");
      setTimeout(() => {
        popupRef.current?.classList.add("animate-fade-in");
        dispatch(updateFeaturesPopup({ step: featuresPopupState.step - 1 }));
      }, 100);
    } else {
      dispatch(updateFeaturesPopup({ step: featuresPopupState.step - 1 }));
    }
  };

  const handleClose = () => {
    dispatch(updateFeaturesPopup({ step: 0, visible: false }));

    if (user?.miscs?.firstTime) {
      dispatch(updateUserMiscs({ ...user.miscs, firstTime: false }));
    }
  };

  if (featuresPopupState.step === 0 || !data) return null;

  const popupStyle: React.CSSProperties = {
    ...customStyle,
    top: data.top ?? "auto",
    bottom: data.bottom ?? "auto",
    left: data.left ?? "auto",
    right: data.right ?? "auto",
  };

  return (
    <div
      ref={popupRef}
      id="popupItem"
      className={`
        fixed w-[216px] bg-[#141313f2] shadow-[0px_10px_37px_0px_rgba(53,54,54,0.36)]
        p-[30px_12px_10px_12px] flex flex-col justify-center items-center gap-4
        z-[11] animate-fade-in
        ${
          data.arrowHeadRight
            ? "rounded-tl-[10px] rounded-tr-[10px] rounded-br-none rounded-bl-[10px]"
            : "rounded-tl-[10px] rounded-tr-[10px] rounded-br-[10px] rounded-bl-none"
        }
      `}
      style={popupStyle}
    >
      {data.icon}

      <span className="text-white text-xs font-['Quicksand'] tracking-normal" id="popupItem">
        {data.title}
      </span>

      <span
        className="text-[#9a9a9a] text-xs font-['Quicksand'] tracking-normal text-center"
        id="popupItem"
      >
        {data.text}
      </span>

      <div className="flex justify-between items-center w-full">
        <div className="flex justify-start min-w-[30px] h-[30px]">
          {featuresPopupState.step !== 1 && (
            <button
              className="opacity-20 hover:opacity-100 transition-opacity text-white rotate-180"
              onClick={handleBackButton}
              id="popupItem"
            >
              <NextIcon className="w-[22px] h-[22px]" />
            </button>
          )}
        </div>

        <div className="flex gap-[5px] absolute left-1/2 bottom-[22px] -translate-x-1/2">
          {[1, 2, 3, 4].map((step) => (
            <div
              key={step}
              className={`
                w-2 h-2 border border-[#7c7c7c] rounded-full transition-all duration-300
                ${featuresPopupState.step === step ? "bg-white" : "bg-transparent"}
              `}
            />
          ))}
        </div>

        <div className="flex justify-end min-w-[30px] h-[30px]">
          {featuresPopupState.step !== 4 ? (
            <button
              className="flex justify-end items-center text-[9px] gap-[7px] text-white hover:opacity-80 transition-opacity"
              onClick={handleNextButton}
              id="popupItem"
            >
              {featuresPopupState.step === 1 && "NEXT"}
              <NextIcon className="w-[22px] h-[22px]" />
            </button>
          ) : (
            <button
              className="flex justify-end items-center text-[9px] gap-[7px] text-white hover:opacity-80 transition-opacity"
              onClick={handleClose}
              id="popupItem"
            >
              DONE
            </button>
          )}
        </div>
      </div>

      <TailIcon
        className={`
          absolute w-5 h-5 text-[#141313f2]
          ${data.arrowHeadRight ? "bottom-[-20px] right-0" : "bottom-[-20px] left-0 -scale-x-100"}
        `}
      />
    </div>
  );
};

export default FeaturesPopup;
