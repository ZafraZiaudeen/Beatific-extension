import React, { useMemo } from "react";
import Lottie from "lottie-react";
import LottieErrorBoundary from "../ErrorBoundary/LottieErrorBoundary";
import spacemanAnimation from "@/assets/spaceman.json";

interface LoadingScreenProps {
    progressBarVisible: boolean;
    hide: boolean;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({
    progressBarVisible,
    hide,
}) => {
    const safeSpacemanAnimation = useMemo(
        () => JSON.parse(JSON.stringify(spacemanAnimation)),
        []
    );

    if (!progressBarVisible) return null;

    return (
        <div
            className={`fixed top-0 left-0 w-full h-full bg-white/75 backdrop-blur-md z-[999999] flex flex-col text-black gap-2.5 justify-center items-center ${hide ? "opacity-0 transition-opacity duration-300" : ""
                }`}
        >
            <LottieErrorBoundary>
                <Lottie
                    animationData={safeSpacemanAnimation}
                    style={{ width: 100, height: "auto", marginBottom: 20 }}
                />
            </LottieErrorBoundary>
            <span className="font-['Canela'] text-[32px] tracking-normal">
                Getting your goodness ready!
            </span>
        </div>
    );
};

export default LoadingScreen;
