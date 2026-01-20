import React from "react";
import arrowForward from "../../assets/images/arrowOnly.svg";

interface NextButtonProps {
  loading?: boolean;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  className?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

const NextButton: React.FC<NextButtonProps> = ({
  loading = false,
  disabled = false,
  type = "button",
  className = "",
  onClick,
}) => {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={
        "w-20 h-20 border-2 border-white rounded-full transition-colors duration-300 ease-in-out hover:bg-[#55b72e] flex items-center justify-center cursor-pointer max-md:w-[70px] max-md:h-[70px] max-md:mt-0 disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0 " +
        className
      }
      style={{
        boxShadow: "0px 4px 36px 0px rgba(53, 54, 54, 0.45)",
      }}
    >
      {loading ? (
        <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin max-md:w-5 max-md:h-5" />
      ) : (
        <img
          src={arrowForward}
          className="ml-[-27px] mb-[-4px] max-md:ml-[-18px] max-md:mb-[-3px] max-md:w-[50px]"
          alt="Arrow"
        />
      )}
    </button>
  );
};

export default NextButton;
