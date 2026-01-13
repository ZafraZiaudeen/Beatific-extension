import React, { useState, useEffect } from "react";
import ContentEditable from "react-contenteditable";
import smallPinkTick from "../../../../assets/images/smallPinkTick.svg";
import happy from "../../../../assets/images/happy.png";
import sad from "../../../../assets/images/sad.png";
import sadGif from "../../../../assets/images/sad.gif";
import happyGif from "../../../../assets/images/happy.gif";

const Moon = ({ fill, style }: { fill: string; style?: React.CSSProperties }) => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" style={style}>
    <path
      d="M7.5 0C3.36 0 0 3.36 0 7.5C0 11.64 3.36 15 7.5 15C11.64 15 15 11.64 15 7.5C15 3.36 11.64 0 7.5 0Z"
      fill={fill}
    />
  </svg>
);

interface DarkBottomUIProps {
  styles?: Record<string, string>;
  selectedTheme: any;
  planData: any;
  updatePlanField: (field: string, value: unknown) => void;
  plannerToggles: {
    todayHappyScale?: { value: boolean };
    todayHappyMoment?: { value: boolean };
    todayQuestion?: { value: boolean };
    exercise?: { value: boolean };
    meditaion?: { value: boolean };
    relaxation?: { value: boolean };
    [key: string]: { value: boolean } | undefined;
  };
}

const SCALE_COLORS: Record<string, string> = {
  "10": "#363636",
  "9": "#4A4A4A",
  "8": "#5F5F5F",
  "7": "#727272",
  "6": "#878787",
  "5": "#9A9A9A",
  "4": "#AEAEAE",
  "3": "#C2C2C2",
  "2": "#D6D6D6",
  "1": "#E9E9E9",
};

const RANDOM_QUESTIONS = [
  "What made you smile today?",
  "What are you grateful for today?",
  "What's one thing you learned today?",
  "What would make today even better?",
  "What's the best part of your day so far?",
  "What are you looking forward to tomorrow?",
  "What's one thing you're proud of today?",
  "How did you make someone's day better?",
  "What challenged you today and how did you overcome it?",
  "What inspired you today?",
];

export default function DarkBottomUI({
  selectedTheme,
  planData,
  updatePlanField,
  plannerToggles,
}: DarkBottomUIProps) {
  const happyScaleValue = planData.happyScale || "";
  const happyMomentValue = planData.happyMoment || "";
  
  const [dailyQuestionValue, setDailyQuestionValue] = useState(() => {
    if (planData.dailyQuestion?.question?.trim()) {
      return planData.dailyQuestion;
    }
    const randomIndex = Math.floor(Math.random() * RANDOM_QUESTIONS.length);
    return {
      question: RANDOM_QUESTIONS[randomIndex],
      answer: planData.dailyQuestion?.answer || "",
    };
  });

  const [moonColor, setMoonColor] = useState(true);

  const isExercise =
    plannerToggles?.exercise?.value ||
    plannerToggles?.meditaion?.value ||
    plannerToggles?.relaxation?.value;

  const happinessScale = plannerToggles?.todayHappyScale?.value;
  const happyMoment = plannerToggles?.todayHappyMoment?.value;

  const handleHappyScaleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updatePlanField("happyScale", e.target.value);
  };

  const handleHappyMomentChange = (e: { target: { value: string } }) => {
    updatePlanField("happyMoment", e.target.value);
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text/plain");
    document.execCommand("insertText", false, text);
  };

  const handleDailyQuestionChange = (e: { target: { value: string } }) => {
    const updatedQuestion = {
      question: dailyQuestionValue?.question,
      answer: e.target.value,
    };
    setDailyQuestionValue(updatedQuestion);
    updatePlanField("dailyQuestion", updatedQuestion);
  };

  useEffect(() => {
    setMoonColor(selectedTheme.name === "white");
  }, [selectedTheme]);

  // Update dailyQuestionValue when planData changes from backend
  useEffect(() => {
    if (planData.dailyQuestion?.question?.trim()) {
      setDailyQuestionValue(planData.dailyQuestion);
    }
  }, [planData.dailyQuestion]);

  const happyScaleInt = parseInt(happyScaleValue || "0", 10);

  const scaleItems = ["10", "9", "8", "7", "6", "5", "4", "3", "2", "1"];

  return (
    <div
      className="bg-[#fbfbfb] py-[45px] border-t border-b border-[#f1f1f157]"
      style={{
        background: selectedTheme.darkBottomBg,
        borderTopColor:
          selectedTheme.name === "black" ? "#f1f1f157" : "#EBEBEB",
        marginTop: isExercise ? 0 : 45,
      }}
    >
      {happinessScale && (
        <div className="mb-[71px] max-h-[83px] animate-scale-up-center" id="happinessScale">
          <div className="flex items-center gap-[23px] ml-5 mb-[41px] relative w-fit section-name max-md:justify-center max-md:-ml-5">
            {!moonColor && <Moon fill="white" style={{ opacity: 0 }} />}
            {moonColor && <Moon fill="black" style={{ opacity: 0 }} />}
            <span className="pl-5 tracking-[1px]">TODAY'S HAPPY SCALE</span>
            <button className="question-icon-btn max-md:hidden" id="doNotClose" />
          </div>
          <div className="ml-[69px] flex flex-row-reverse items-center w-[576px] max-md:w-full max-md:max-w-full max-md:px-5 max-md:ml-0">
            {happyScaleInt <= 3 && (
              <img src={happy} alt="smiley 10" className="max-w-[30px]" />
            )}
            {happyScaleInt > 3 && (
              <img src={happyGif} alt="smiley 10" className="max-w-[30px]" />
            )}

            {scaleItems.map((num) => {
              const numValue = parseInt(num);
              const isActive = happyScaleInt > 0 && numValue <= happyScaleInt;
              const isSelected = happyScaleValue === num;
              
              return (
                <React.Fragment key={num}>
                  <hr
                    className="w-[34px] h-[1px] border-none transition-all duration-300"
                    style={{ background: selectedTheme.happyHrBg }}
                  />
                  <input
                    type="radio"
                    name="happyScale"
                    id={`happyScale${num}`}
                    value={num}
                    checked={happyScaleValue === num}
                    onChange={handleHappyScaleChange}
                    className="hidden"
                  />
                  <div className="relative flex flex-col items-center">
                    <img
                      className="absolute w-[14px] h-[14px] -top-[7px] left-[5px] transition-opacity duration-300"
                      style={{
                        visibility: isSelected ? "visible" : "hidden",
                      }}
                      src={smallPinkTick}
                      alt="small Pink tick"
                    />
                    <label
                      className="text-center text-[11px] flex justify-center items-center w-6 h-6 rounded-full cursor-pointer text-white hover:shadow-[0px_3px_3px_#ff8bd0] hover:border-[0.5px] hover:border-[#ff90d0] transition-all duration-300 ease-in-out"
                      style={{
                        boxShadow: isSelected ? "0px 3px 3px #FF8BD0" : "",
                        backgroundColor: isActive ? "#ff90d0" : SCALE_COLORS[num],
                      }}
                      htmlFor={`happyScale${num}`}
                    >
                      {num}
                    </label>
                  </div>
                </React.Fragment>
              );
            })}

            <hr
              className="w-[34px] h-[1px] border-none"
              style={{ background: selectedTheme.happyHrBg }}
            />

            {(happyScaleInt === 0 || happyScaleInt >= 3) && (
              <img src={sad} alt="smiley 1" className="max-w-[30px]" />
            )}
            {happyScaleInt > 0 && happyScaleInt < 3 && (
              <img src={sadGif} alt="smiley 1" className="max-w-[30px]" />
            )}
          </div>
        </div>
      )}

      <div className="ml-[51px] mb-[44px] flex items-center max-md:justify-center max-md:w-full max-md:ml-0">
        {happyMoment && (
          <div className="p-[1px] w-[603px] rounded-[11px] gradient-border-focus mb-5 max-md:w-[98%]">
            <div
              className="w-[601px] min-h-[91px] p-[15px_20px_10px_24px] flex flex-col border border-[#f1ecff] rounded-[10px] overflow-hidden animate-scale-up-center focus-within:border-transparent max-md:w-full max-md:max-w-full max-md:min-w-full"
              style={{
                borderColor: selectedTheme.darkBorder,
                backgroundColor: selectedTheme.background,
              }}
              id="happyMomentSection"
            >
              <div className="relative flex items-center gap-[13px] w-fit section-name">
                <span className="tracking-[1px]" style={{ color: selectedTheme.text }}>
                  TODAY'S HAPPY MOMENT
                </span>
                <button className="question-icon-btn max-md:hidden" id="doNotClose" />
              </div>
              <ContentEditable
                id="excitedAboutToday2"
                className="border-l-0 border-r-0 border-t-0 outline-none overflow-hidden font-sans border-b-[0.5px] border-b-[#e2e2e2] w-full h-[22px] text-[#4e1f77] mt-[7px] p-0 min-h-[22px] inline-block overflow-y-hidden"
                html={happyMomentValue?.replaceAll("\n", "<br>") || ""}
                disabled={false}
                onPaste={handlePaste}
                onChange={handleHappyMomentChange}
                style={{
                  borderBottom: selectedTheme.borders,
                  color: selectedTheme.inputText,
                }}
              />
            </div>
          </div>
        )}
      </div>

      {plannerToggles?.todayQuestion?.value && (
        <div className="ml-[51px] w-[603px] max-w-[603px] pr-5 animate-scale-up-center max-md:pr-5 max-md:pl-5 max-md:ml-0 max-md:max-w-full max-md:w-full">
          <div className="relative flex items-center gap-[13px] w-fit section-name max-md:w-full max-md:pr-0">
            <button
              className="question-icon-btn max-md:hidden"
              style={{ marginLeft: -34, marginTop: 0 }}
              id="doNotClose"
            />
            <div className="flex gap-[3px] max-md:flex-col max-md:gap-y-[10px] max-md:w-full max-md:pr-0">
              <span
                className="min-w-[150px] tracking-[1px] max-md:min-w-0"
                style={{ color: selectedTheme.text }}
              >
                TODAY'S QUESTION -
              </span>
              <span className="tracking-[0] max-md:w-full max-md:break-words">
                {dailyQuestionValue?.question}
              </span>
            </div>
          </div>
          <ContentEditable
            id="todayQuestion"
            className="border-l-0 border-r-0 border-t-0 outline-none overflow-hidden font-sans border-b-[0.5px] border-b-[#e2e2e2] w-full max-w-full h-[22px] text-[#4e1f77] mt-[7px] p-0 min-h-[22px] inline-block overflow-y-hidden max-md:w-full"
            html={
              dailyQuestionValue?.answer
                ?.replaceAll("\n", "<br>")
                ?.replaceAll("undefined", "") || ""
            }
            disabled={false}
            onChange={handleDailyQuestionChange}
            onPaste={handlePaste}
            style={{
              backgroundColor: "transparent",
              borderBottom: selectedTheme.borders,
              color: selectedTheme.inputText,
              outline: "none",
            }}
          />
        </div>
      )}
    </div>
  );
}
