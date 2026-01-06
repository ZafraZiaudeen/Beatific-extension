import Loader from "../Loader/Loader";
import arrowForward from "../../assets/images/arrowOnly.svg";

interface ArrowButtonProps {
  onClick: () => void;
  disabled?: boolean;
  loading?: boolean;
  isMobile?: boolean;
}

const ArrowButton: React.FC<ArrowButtonProps> = ({
  onClick,
  disabled = false,
  loading = false,
  isMobile = false,
}) => {
  if (isMobile) {
    return (
      <button
        type="button"
        onClick={onClick}
        disabled={disabled || loading}
        className="md:hidden w-full h-[50px] rounded-full text-white font-semibold text-sm tracking-widest transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
        style={{
          background: loading
            ? "#666"
            : "linear-gradient(90deg, #9D4EDD 0%, #3A86FF 100%)",
          boxShadow: "0px 4px 20px 0px rgba(157, 78, 221, 0.4)",
        }}
      >
        {loading ? "Loading..." : "N E X T"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || loading}
      className="hidden md:flex w-20 h-20 border-2 border-white rounded-full transition-colors duration-300 ease-in-out hover:bg-[#55b72e] items-center justify-center cursor-pointer flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
      style={{
        boxShadow: "0px 4px 36px 0px rgba(53, 54, 54, 0.45)",
      }}
    >
      {loading ? (
        <Loader />
      ) : (
        <img
          src={arrowForward}
          className="ml-[-27px] mb-[-4px]"
          alt="Next"
        />
      )}
    </button>
  );
};

export default ArrowButton;