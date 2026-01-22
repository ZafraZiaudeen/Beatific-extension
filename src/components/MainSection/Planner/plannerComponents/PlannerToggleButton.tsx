import React from "react";
import plan from "@/assets/images/plan.svg";
import CloseDefault from "../../../../assets/images/defaultClose.svg?react";

interface PlannerToggleButtonProps {
  visible: boolean;
  handleToggleButton: () => void;
  buttonRef: React.RefObject<HTMLButtonElement | null>;
}

const PlannerToggleButton: React.FC<PlannerToggleButtonProps> = ({
  visible,
  handleToggleButton,
  buttonRef,
}) => {
  return (
    <button
      className={`
      absolute right-[15px] bottom-[5px] m-[5px] bg-none border-none cursor-pointer h-[26px] rounded-[5px]
      ${visible ? "max-md:!absolute max-md:!top-[10px] max-md:!right-[5px] max-md:!bottom-auto max-md:!z-[10001]" : ""}
      ${visible ? "transition-all duration-300 transform scale-100" : ""}
    `}
      onClick={handleToggleButton}
      ref={buttonRef as React.RefObject<HTMLButtonElement>}
    >
      {!visible && (
        <img
          src={plan}
          alt="settings view toggle"
          id="doNotClose"
          className="h-[25.74px] w-[19px]"
        />
      )}
      {visible && (
        <div
          className="w-6 h-6 rounded-full cursor-pointer bg-white flex justify-center items-center transition-all duration-300 hover:bg-black group shadow-md max-md:shadow-lg"
          id="doNotClose"
        >
          <CloseDefault className="max-w-6 max-h-6 group-hover:text-white" id="doNotClose" />
        </div>
      )}
    </button>
  );
};

export default PlannerToggleButton;
