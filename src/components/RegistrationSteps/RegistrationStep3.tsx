import React from "react";
import { WriteEmailConfirmation } from "../TypeWriter/TypeWriterComponents";
import BackButton from "@/components/Button/BackButton";
import FormRegistrationInput from "@/components/InputField/FormRegistrationInput";
import ArrowButton from "@/components/Button/ArrowButton";
import { validateConfirmCode } from "@/utils/formValidation";

interface RegistrationStep3Props {
    setStep: (step: "1" | "2" | "3" | "4") => void;
    loading: boolean;
    handleConfirmCodeNext: (e: React.FormEvent) => void;
    handleResendCode: () => void;
    showAlert: (message: string, isError: boolean, isSticky: boolean) => void;
    progressBadges: React.ReactNode;
    isSendingCode: boolean;
}

const RegistrationStep3: React.FC<RegistrationStep3Props> = ({
    setStep,
    loading,
    handleConfirmCodeNext,
    handleResendCode,
    showAlert,
    progressBadges,
    isSendingCode,
}) => {
    return (
        <div className="flex flex-col items-center w-full">
            <div className="w-full mb-[42px] h-[120px] flex items-end justify-center max-md:mb-6 max-md:h-[80px]">
                <WriteEmailConfirmation />
            </div>
            <BackButton onClick={() => setStep("2")} isMobileTopLeft />

            <div className="flex flex-col md:flex-row items-center gap-4 w-full max-w-[90vw] md:w-auto">
                <BackButton onClick={() => setStep("2")} />
                <FormRegistrationInput
                    form="registration"
                    name="confirmCode"
                    isCodeField
                    validate={validateConfirmCode}
                    onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) =>
                        e.key === "Enter" &&
                        handleConfirmCodeNext(e as unknown as React.FormEvent)
                    }
                />
                <ArrowButton
                    onClick={() =>
                        handleConfirmCodeNext(
                            new Event("submit") as unknown as React.FormEvent
                        )
                    }
                    disabled={loading}
                />
                <ArrowButton
                    onClick={() =>
                        handleConfirmCodeNext(
                            new Event("submit") as unknown as React.FormEvent
                        )
                    }
                    disabled={loading}
                    isMobile
                />
            </div>

            <div className="flex items-center justify-center gap-2 mt-[52.5px]">
                {progressBadges}
            </div>

            <div className="mt-6 text-center">
                <p
                    className="text-white text-sm"
                    style={{ textShadow: "0px 2px 4px rgba(0, 0, 0, 0.6)" }}
                >
                    Can't find it?{" "}
                    <button
                        type="button"
                        onClick={handleResendCode}
                        className="underline hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={loading || isSendingCode}
                    >
                        {isSendingCode ? "Sending..." : "Resend the secret code"}
                    </button>
                </p>
            </div>
        </div>
    );
};

export default RegistrationStep3;
