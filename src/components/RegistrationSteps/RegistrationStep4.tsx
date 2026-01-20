import React from "react";
import { WritePassword } from "../TypeWriter/TypeWriterComponents";
import BackButton from "@/components/Button/BackButton";
import FormRegistrationInput from "@/components/InputField/FormRegistrationInput";
import ArrowButton from "@/components/Button/ArrowButton";
import lock from "../../assets/images/2886699.svg";
import { validatePassword } from "@/utils/formValidation";

interface RegistrationStep4Props {
    setStep: (step: "1" | "2" | "3" | "4") => void;
    loading: boolean;
    passwordVisible: boolean;
    togglePasswordVisibility: () => void;
    password: any;
    handlePasswordSubmit: () => void;
    progressBadges: React.ReactNode;
    eyeIcon: React.ReactNode;
}

const RegistrationStep4: React.FC<RegistrationStep4Props> = ({
    setStep,
    loading,
    passwordVisible,
    togglePasswordVisibility,
    password,
    handlePasswordSubmit,
    progressBadges,
    eyeIcon,
}) => {
    return (
        <div className="flex flex-col items-center w-full">
            <div className="w-full mb-[42px] h-[120px] flex items-end justify-center max-md:mb-6 max-md:h-[80px]">
                <WritePassword />
            </div>
            <BackButton onClick={() => setStep("3")} isMobileTopLeft />

            <div className="flex flex-col md:flex-row items-center gap-4 w-full max-w-[90vw] md:w-auto">
                <BackButton onClick={() => setStep("3")} />
                <FormRegistrationInput
                    form="registration"
                    name="password"
                    iconSrc={lock}
                    iconAlt="lock icon"
                    iconSizeClass="w-[13.36px] h-[17.76px]"
                    placeholder="password"
                    type={passwordVisible ? "text" : "password"}
                    validate={validatePassword}
                    onKeyDown={(e) => e.code === "Enter" && handlePasswordSubmit()}
                    autoComplete="current-password"
                    rightContent={eyeIcon}
                    onRightClick={togglePasswordVisibility}
                />
                <ArrowButton
                    onClick={handlePasswordSubmit}
                    disabled={!password || loading}
                    loading={loading}
                />
                <ArrowButton
                    onClick={handlePasswordSubmit}
                    disabled={!password || loading}
                    loading={loading}
                    isMobile
                />
            </div>

            <div className="flex items-center justify-center gap-2 mt-[52.5px]">
                {progressBadges}
            </div>
        </div>
    );
};

export default RegistrationStep4;
