import React from "react";
import Spirals from "../Spirals";
import { type ColorTheme } from "../../../../constants/themes";

interface PlannerBindersProps {
  plannerCover: boolean;
  winHeight: number;
  selectedTheme: ColorTheme;
}

const PlannerBinders: React.FC<PlannerBindersProps> = ({
  plannerCover,
  winHeight,
  selectedTheme,
}) => {
  if (!plannerCover) return null;

  return (
    <>
      <div className="absolute top-1/2 -translate-y-1/2 -right-8 h-[80%] w-[87px] z-[1] flex items-center max-md:hidden">
        <Spirals winHeight={winHeight} />
      </div>
      <div
        className="w-8 absolute left-[1rem] top-0 rounded-l-[19px] animate-opacity max-md:hidden"
        style={{
          background: selectedTheme.previousPageThree,
          boxShadow: "0px 0px 11px #00000015",
          height: "calc(100% - 8px)",
        }}
      />
      <div
        className="w-8 absolute left-[2rem] top-0 rounded-l-[19px] animate-opacity max-md:hidden"
        style={{
          background: selectedTheme.previousPageTwo,
          boxShadow: "0px 0px 11px #00000015",
          height: "calc(100% - 8px)",
        }}
      />
      <div
        className="w-8 absolute left-[3rem] top-0 rounded-l-[19px] animate-opacity max-md:hidden"
        style={{
          background: selectedTheme.background,
          boxShadow: "0px 0px 11px #00000015",
          height: "calc(100% - 8px)",
        }}
      />
    </>
  );
};

export default PlannerBinders;
