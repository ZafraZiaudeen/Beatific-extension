import React from "react";
import { useDailyQuestion } from "@/hooks/useDailyQuestion";
import Greeting from "@/components/DailyQuestion/Greeting";
import QuestionLabel from "@/components/DailyQuestion/QuestionLabel";
import AnswerInput from "@/components/DailyQuestion/AnswerInput";

const DailyQuestion: React.FC = () => {
  const { question, answer, fadedOut, isFocused, loading, userName, updateAnswer, setFocus } =
    useDailyQuestion();

  return (
    <div
      className={`absolute inset-0 flex items-center justify-center transition-opacity px-4 max-md:px-2 max-md:pb-[120px] ${
        fadedOut ? "duration-[3s]" : "duration-0"
      }`}
      style={{ opacity: fadedOut ? 0.04 : 1 }}
    >
      <div className="flex flex-col items-center w-full max-w-[1200px]">
        <Greeting userName={userName} />

        <form className="flex flex-col items-center mt-[21.5px] gap-[46.5px] max-md:gap-[24px] max-md:mt-[16px] w-full">
          <QuestionLabel question={question} loading={loading} />

          <AnswerInput
            answer={answer}
            isFocused={isFocused}
            onAnswerChange={updateAnswer}
            onFocusChange={setFocus}
          />
        </form>
      </div>
    </div>
  );
};

export default DailyQuestion;
