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
    <div className="relative p-[2px] w-[1023px] max-md:w-[90vw] max-md:max-w-[90%]">
      {isFocused && (
        <div className="absolute inset-0 rounded-[32px] pointer-events-none p-[1px] bg-[linear-gradient(45deg,#ffba39,#ba38ff)] [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [-webkit-mask-composite:xor] [mask-composite:exclude]" />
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
        className={`w-full border-none outline-none resize-none font-quicksand rounded-[30px] transition-all duration-300 ease-in-out transform overflow-hidden min-h-[49px] h-[49px] text-[16px] py-[14px] text-[#401466] tracking-[0px] font-medium flex items-center [scrollbar-width:none] [-ms-overflow-style:none] ${
          isFocused ? "px-[30px] bg-white" : "px-[34px] bg-[#ffffff82]"
        }`}
      />
    </div>
  );
};

export default AnswerInput;
