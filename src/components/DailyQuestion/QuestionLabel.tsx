import React from "react";

interface QuestionLabelProps {
    question: string;
}

const QuestionLabel: React.FC<QuestionLabelProps> = ({ question }) => {
    return (
        <label
            htmlFor="answer"
            className="text-white text-center font-canela font-extralight tracking-[0px] cursor-pointer max-md:text-[28px] max-md:leading-[36px] max-md:px-8 max-md:max-w-[90%]"
            style={{
                fontSize: "37px",
                lineHeight: "45px",
                maxWidth: "80%",
                textShadow: "0 4px 36px rgb(53 54 54 / 68%)",
            }}
        >
            {question}
        </label>
    );
};

export default QuestionLabel;
