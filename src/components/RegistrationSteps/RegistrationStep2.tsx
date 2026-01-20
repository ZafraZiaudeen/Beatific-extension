import React from "react";
import { WriteEmail } from "../TypeWriter/TypeWriterComponents";
import BackButton from "@/components/Button/BackButton";
import FormRegistrationInput from "@/components/InputField/FormRegistrationInput";
import ArrowButton from "@/components/Button/ArrowButton";
import mail from "../../assets/images/482947.svg";
import { validateEmail } from "@/utils/formValidation";

interface RegistrationStep2Props {
    setStep: (step: "1" | "2" | "3" | "4") => void;
    loading: boolean;
    handleEmailNext: (e: React.FormEvent) => void;
    progressBadges: React.ReactNode;
}

const RegistrationStep2: React.FC<RegistrationStep2Props> = ({
    setStep,
    loading,
    handleEmailNext,
    progressBadges,
}) => {
    return (
        <div className="flex flex-col items-center w-full">
            <div className="w-full mb-[42px] h-[120px] flex items-end justify-center max-md:mb-6 max-md:h-[80px]">
                <WriteEmail />
            </div>
            <BackButton onClick={() => setStep("1")} isMobileTopLeft />

            <div className="flex flex-col md:flex-row items-center gap-4 w-full max-w-[90vw] md:w-auto">
                <BackButton onClick={() => setStep("1")} />
                <FormRegistrationInput
                    form="registration"
                    name="email"
                    iconSrc={mail}
                    iconAlt="mail icon"
                    iconSizeClass="w-[15.16px] h-[11.38px]"
                    placeholder="email"
                    type="text"
                    validate={validateEmail}
                    onKeyDown={(e) =>
                        e.code === "Enter" &&
                        handleEmailNext(e as unknown as React.FormEvent)
                    }
                    autoComplete="email"
                />
                <ArrowButton
                    onClick={() =>
                        handleEmailNext(new Event("submit") as unknown as React.FormEvent)
                    }
                    disabled={loading}
                />
                <ArrowButton
                    onClick={() =>
                        handleEmailNext(new Event("submit") as unknown as React.FormEvent)
                    }
                    disabled={loading}
                    isMobile
                />
            </div>

            <div className="flex items-center justify-center gap-2 mt-[52.5px]">
                {progressBadges}
            </div>
        </div>
    );
};

export default RegistrationStep2;
