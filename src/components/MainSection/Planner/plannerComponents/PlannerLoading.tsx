import React from "react";
import loadingCat from "../../../../assets/images/cat.gif";

interface PlannerLoadingProps {
  fetchingPlanner: boolean;
  isToday: boolean;
}

const PlannerLoading: React.FC<PlannerLoadingProps> = ({ fetchingPlanner, isToday }) => {
  if (!fetchingPlanner || isToday) return null;

  return (
    <div className="absolute w-full h-full bg-white/50 flex justify-center items-center z-[9] backdrop-blur-sm rounded-[20px]">
      <div className="flex scale-[0.4]">
        <img
          className="w-[400px] -ml-[70%] animate-scale-up-center"
          src={loadingCat}
          alt="loading"
        />
      </div>
    </div>
  );
};

export default PlannerLoading;
