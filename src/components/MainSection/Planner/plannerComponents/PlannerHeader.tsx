import React from "react";
import calendarIcon from "../../../../assets/images/calendar.svg";
import Tail from "../../../../assets/images/chatArrow.svg?react";
import TodayIconNew from "../../../../assets/images/goToTodayNew.svg?react";
import LightModeActive from "../../../../assets/images/light_mode_active.svg?react";
import LightModeInactive from "../../../../assets/images/light_mode_inactive.svg?react";
import DarkModeActive from "../../../../assets/images/dark_mode_moon_active.svg?react";
import DarkModeInactive from "../../../../assets/images/dark_mode_moon_inactive.svg?react";
import colorThemes, { type ColorTheme } from "../../../../constants/themes";

interface PlannerHeaderProps {
  selectedTheme: ColorTheme;
  dateState: { day: number; month: string; year: number };
  isToday: boolean;
  handleGoToToday: (e: React.MouseEvent) => void;
  changeTheme: (theme: ColorTheme) => void;
  mobileCalendarOpen: boolean;
  handleMobileCalendarButton: (e: React.MouseEvent) => void;
}

const PlannerHeader: React.FC<PlannerHeaderProps> = ({
  selectedTheme,
  dateState,
  isToday,
  handleGoToToday,
  changeTheme,
  mobileCalendarOpen,
  handleMobileCalendarButton,
}) => {
  return (
    <>
      <button
        className={`hidden max-md:!flex justify-center items-center w-10 h-8 rounded-md border border-[#db5454] bg-white fixed top-[15%] z-[1000] font-semibold transition-all duration-300 ${mobileCalendarOpen ? "max-md:!right-[138px]" : "max-md:!right-0"}`}
        onClick={handleMobileCalendarButton}
        type="button"
      >
        <img src={calendarIcon} alt="calendar icon" className="w-5 h-5" />
      </button>

      <div className="flex pb-[14px] justify-between max-md:flex-row max-md:flex-wrap max-md:px-4">
        <div
          className="text-[10px] ml-[51px] mt-[14px] w-[180px] h-7 rounded-full flex items-center gap-6 mb-[14px] text-white tracking-[3px] relative max-md:ml-0"
          style={{ background: selectedTheme.dateContainerFill }}
        >
          <div
            className="w-[13px] h-[13px] rounded-full ml-[10px]"
            style={{
              background:
                "linear-gradient(0deg, hsla(21, 88%, 45%, 1) 0%, hsla(49, 76%, 64%, 1) 70%)",
            }}
          />
          <div className="uppercase flex items-center">
            {dateState.month}
            <span className="h-2 text-[#707070]">*</span>
            {dateState.day}
            <span className="h-2 text-[#707070]">*</span>
            {dateState.year}
          </div>
          {!isToday && (
            <button
              className="w-[35px] h-7 bg-transparent text-black border border-[#d9d9d9] absolute font-quicksand -right-16 text-[10px] rounded-full flex justify-center items-center tracking-[3px] outline-none transition-all duration-300 ease-in-out hover:bg-black group"
              onClick={handleGoToToday}
              id="doNotClose"
            >
              <div className="hidden opacity-0 transition-all duration-300 group-hover:opacity-100 fixed bg-black text-white -top-4 left-[340px] p-2 w-[75px] tracking-[0] rounded-tl rounded-tr rounded-bl text-left">
                Go to today
                <Tail className="transform -scale-x-100 absolute -bottom-[15px] -left-[2px] h-[15px]" />
              </div>
              <TodayIconNew
                id="doNotClose"
                className="pointer-events-none group-hover:text-white"
                style={{ color: selectedTheme.text }}
              />
            </button>
          )}
        </div>

        <div className="flex items-center ml-[30px] gap-4 mr-12 max-md:mr-0 max-md:ml-0">
          <button
            className="w-6 h-6 rounded-full border-none outline-none bg-transparent relative"
            style={{ background: "transparent" }}
            onClick={(e) => {
              e.preventDefault();
              changeTheme(colorThemes[0] as ColorTheme);
            }}
          >
            {selectedTheme.name === "white" ? (
              <LightModeActive className="pointer-events-none" />
            ) : (
              <LightModeInactive className="pointer-events-none" />
            )}
          </button>
          <button
            className="w-6 h-6 rounded-full border-none outline-none bg-transparent relative"
            style={{ background: "transparent" }}
            onClick={(e) => {
              e.preventDefault();
              changeTheme(colorThemes[1] as ColorTheme);
            }}
          >
            {selectedTheme.name === "black" ? (
              <DarkModeActive className="pointer-events-none" />
            ) : (
              <DarkModeInactive className="pointer-events-none" />
            )}
          </button>
        </div>
      </div>

      <hr
        className="w-full border-t-[0.5px] max-md:hidden"
        style={{
          borderColor: selectedTheme.dateBorder,
        }}
      />
    </>
  );
};

export default PlannerHeader;
