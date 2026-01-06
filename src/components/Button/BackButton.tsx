import backArrow from "../../assets/images/backArrow.svg";
import arrowForward from "../../assets/images/arrowOnly.svg";

interface BackButtonProps {
  onClick: () => void;
  isMobileTopLeft?: boolean;
}

const BackButton: React.FC<BackButtonProps> = ({
  onClick,
  isMobileTopLeft = false,
}) => {
  if (isMobileTopLeft) {
    return (
      <div className="md:hidden fixed top-4 left-4 z-20">
        <button
          type="button"
          onClick={onClick}
          className="w-[52px] h-[52px] border-2 border-white/40 rounded-full transition-all duration-300 ease-in-out hover:border-white/60 hover:bg-[#55b72e] flex items-center justify-center cursor-pointer"
          style={{
            boxShadow: "0px 4px 36px 0px rgba(53, 54, 54, 0.25)",
          }}
        >
          <img src={backArrow} className="w-[26px] h-[26px]" alt="Back" />
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="hidden md:flex w-20 h-20 border-2 border-white/40 rounded-full transition-all duration-300 ease-in-out hover:border-white/60 hover:bg-[#55b72e] items-center justify-center cursor-pointer flex-shrink-0"
      style={{
        boxShadow: "0px 4px 36px 0px rgba(53, 54, 54, 0.25)",
      }}
    >
      <img
        src={arrowForward}
        className="rotate-180 w-[60px]"
        alt="Back"
      />
    </button>
  );
};

export default BackButton;