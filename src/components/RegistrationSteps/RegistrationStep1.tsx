import React from "react";
import { WriteName } from "../TypeWriter/TypeWriterComponents";
import FormRegistrationInput from "@/components/InputField/FormRegistrationInput";
import ArrowButton from "@/components/Button/ArrowButton";
import badge from "../../assets/images/badgeMark.svg";
import smallSmile from "../../assets/images/smallsmiley.png";

interface RegistrationStep1Props {
    steps: {
        stepOne: boolean;
        stepTwo: boolean;
        stepThree: boolean;
        stepFour: boolean;
    };
    setSteps: () => void;
    loading: boolean;
    validateName: (name: string) => string | undefined;
    handleNameNext: () => void;
}

const RegistrationStep1: React.FC<RegistrationStep1Props> = ({
    steps,
    setSteps,
    loading,
    validateName,
    handleNameNext,
}) => {
    return (
        <div className="flex flex-col items-center w-full">
            <div className="w-full mb-[42px] h-[120px] flex items-end justify-center max-md:mb-6 max-md:h-[80px]">
                <WriteName steps={steps} setSteps={setSteps} />
            </div>

            <div className="hidden md:flex items-center gap-4">
                <div className="w-20 h-20" />
                <FormRegistrationInput
                    form="registration"
                    name="name"
                    iconSrc={smallSmile}
                    iconAlt="smile icon"
                    iconSizeClass="w-[24px] h-[24px]"
                    placeholder="Name"
                    validate={validateName}
                    onKeyDown={(e) => e.code === "Enter" && handleNameNext()}
                    autoComplete="off"
                />
                <ArrowButton onClick={handleNameNext} disabled={loading} />
            </div>

            <div className="md:hidden w-full flex flex-col items-center gap-4">
                <FormRegistrationInput
                    form="registration"
                    name="name"
                    iconSrc={smallSmile}
                    iconAlt="smile icon"
                    iconSizeClass="w-[24px] h-[24px]"
                    placeholder="Name"
                    validate={validateName}
                    onKeyDown={(e) => e.code === "Enter" && handleNameNext()}
                    autoComplete="off"
                />
                <ArrowButton onClick={handleNameNext} disabled={loading} isMobile />
            </div>

            <div className="flex items-center justify-center gap-2 mt-[52.5px]">
                <img
                    src={badge}
                    className="w-[30px] h-[30px] scale-110 transition-transform duration-200"
                    alt="badge"
                />
                <div className="w-[10px] h-[10px] rounded-full bg-white/30" />
                <div className="w-[10px] h-[10px] rounded-full bg-white/30" />
                <div className="w-[10px] h-[10px] rounded-full bg-white/30" />
            </div>
        </div>
    );
};

export default RegistrationStep1;
