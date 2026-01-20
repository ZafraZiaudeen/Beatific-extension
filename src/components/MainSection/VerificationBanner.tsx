import React from "react";

interface VerificationBannerProps {
    handleResend: (e: React.MouseEvent) => void;
    resendAnimating: boolean;
    resendText: React.RefObject<HTMLSpanElement>;
}

const VerificationBanner: React.FC<VerificationBannerProps> = ({
    handleResend,
    resendAnimating,
    resendText,
}) => {
    return (
        <div className="fixed top-2.5 bg-white text-black text-sm flex z-[9999] px-10 py-3 left-1/2 -translate-x-1/2 rounded-full gap-7 items-center min-w-[245px] min-h-[62px] w-[863px] animate-slide-in">
            <img className="w-10 h-10" alt="notification bell" src="/bell.gif" />
            <span className="min-h-[18px] text-left font-['Quicksand'] font-medium">
                Sent an email verification link 💌! Give your spam folder some side-eye,
                just in case. 😄
            </span>
            <button
                onClick={handleResend}
                className="bg-gradient-to-r from-[#469ee7] to-[#d855f9] px-2.5 py-2 rounded-full text-white font-['Quicksand'] font-bold text-[13px] tracking-[3px] uppercase w-[114px]"
                disabled={resendAnimating}
            >
                <span
                    ref={resendText}
                    className="transition-opacity duration-300 opacity-100"
                >
                    Resend
                </span>
            </button>
        </div>
    );
};

export default VerificationBanner;
