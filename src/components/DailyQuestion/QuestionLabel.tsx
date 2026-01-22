import React from "react";

interface QuestionLabelProps {
  question: string;
  loading?: boolean;
}

const QuestionLabel: React.FC<QuestionLabelProps> = ({ question, loading }) => {
  if (loading || !question) {
    return null;
  }

  return (
    <label
      htmlFor="answer"
      className="text-white text-center font-canela cursor-pointer
                text-[37px] leading-[45px] font-[200] max-w-[80%]
                lg:text-[37px] lg:leading-[45px] lg:font-[200]
                md:text-[32px] md:leading-[40px] md:font-[200]
                max-md:text-[28px] max-md:leading-[32px] max-md:font-[300] max-md:px-4 max-md:max-w-[90%]
                max-sm:text-[25px] max-sm:leading-[28px] max-sm:font-[300]"
      style={{
        fontFamily: '"Canela Light"',
        letterSpacing: "0px",
        textAlign: "center",
        textShadow: "rgba(53, 54, 54, 0.68) 0px 4px 36px",
      }}
    >
      {question}
    </label>
  );
};

export default QuestionLabel;
