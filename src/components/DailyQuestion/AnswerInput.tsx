import React, { useRef, useEffect } from "react";
import { PLACEHOLDER_TEXT } from "@/constants/dailyQuestionConstants";

interface AnswerInputProps {
    answer: string;
    isFocused: boolean;
    onAnswerChange: (value: string) => void;
    onFocusChange: (focused: boolean) => void;
}

const AnswerInput: React.FC<AnswerInputProps> = ({
    answer,
    isFocused,
    onAnswerChange,
    onFocusChange,
}) => {
    const answerInput = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        if (answerInput.current && answer) {
            answerInput.current.value = answer;
        }
    }, [answer]);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        onAnswerChange(e.target.value);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.code === "Enter" || e.code === "NumpadEnter") {
            e.preventDefault();
        }
    };

    return (
        <div
            className="relative p-[2px] w-[1023px] max-md:w-[90vw] max-md:max-w-[90%]"
            style={{
                width: isFocused ? "auto" : undefined,
            }}
        >
            {isFocused && (
                <div
                    className="absolute inset-0 rounded-[32px] pointer-events-none"
                    style={{
                        padding: "2px",
                        background: "linear-gradient(45deg, #ffba39, #ba38ff)",
                        WebkitMask:
                            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                        WebkitMaskComposite: "xor",
                        maskComposite: "exclude",
                    }}
                />
            )}

            <textarea
                ref={answerInput}
                id="answer"
                name="answer"
                placeholder={PLACEHOLDER_TEXT}
                value={answer}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                onFocus={() => onFocusChange(true)}
                onBlur={() => onFocusChange(false)}
                rows={1}
                className="w-full border-none outline-none resize-none font-quicksand rounded-[30px] transition-all duration-300 ease-in-out transform translate-y-[2px]"
                style={{
                    minHeight: "49px",
                    fontSize: "16px",
                    paddingLeft: isFocused ? "30px" : "34px",
                    paddingTop: isFocused ? "8px" : "0",
                    paddingBottom: isFocused ? "8px" : "0",
                    paddingRight: isFocused ? "30px" : "0",
                    backgroundColor: isFocused ? "#fff" : "#ffffff82",
                    color: "#401466",
                    letterSpacing: "0px",
                    fontWeight: 500,
                    alignContent: "center",
                    fieldSizing: isFocused ? "content" : "fixed",
                }}
            />
        </div>
    );
};

export default AnswerInput;
