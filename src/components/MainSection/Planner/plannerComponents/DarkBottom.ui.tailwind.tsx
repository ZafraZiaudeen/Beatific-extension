import React, { useState, useEffect, useRef } from "react";
import { Tooltip } from "@mui/material";
import ContentEditable from "react-contenteditable";
import { useAppSelector, useAppDispatch } from "@/api/hooks";
import { setAnswer } from "@/slices/dailyQuestionSlice";
import { addDailyQuestionPoints } from "@/actions/gamificationAction";
import smallPinkTick from "../../../../assets/images/smallPinkTick.svg";
import happy from "../../../../assets/images/happy.png";
import sad from "../../../../assets/images/sad.png";
import sadGif from "../../../../assets/images/sad.gif";
import happyGif from "../../../../assets/images/happy.gif";
import MoonIcon from "@/assets/images/moonIcon.svg?react";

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

export default function DarkBottomUI({
  selectedTheme,
  planData,
  updatePlanField,
  plannerToggles,
}: DarkBottomUIProps) {
  const dispatch = useAppDispatch();
  const dailyQuestionFromState = useAppSelector((state) => state.dailyQuestion.question);
  const dailyAnswerFromState = useAppSelector((state) => state.dailyQuestion.answer);
  const dailyQuestionLoading = useAppSelector((state) => state.dailyQuestion.loading);
  const isToday = useAppSelector((state) => state.planner.isToday);
  const gamificationTimerRef = useRef<number | null>(null);

  const happyScaleValue = planData.happyScale || "";
  const happyMomentValue = planData.happyMoment || "";

  const [dailyQuestionValue, setDailyQuestionValue] = useState(() => {
    if (dailyQuestionFromState?.trim()) {
      return {
        question: dailyQuestionFromState,
        answer: dailyAnswerFromState || planData.dailyQuestion?.answer || "",
      };
    }
    if (planData.dailyQuestion?.question?.trim()) {
      return planData.dailyQuestion;
    }
    return {
      question: "",
      answer: planData.dailyQuestion?.answer || dailyAnswerFromState || "",
    };
  });

  const [moonColor, setMoonColor] = useState(true);
  const [happyScaleInfoOpen, setHappyScaleInfoOpen] = useState(false);
  const [happyMomentInfoOpen, setHappyMomentInfoOpen] = useState(false);
  const [todayQuestionInfoOpen, setTodayQuestionInfoOpen] = useState(false);

  const isExercise =
    plannerToggles?.exercise?.value ||
    plannerToggles?.meditaion?.value ||
    plannerToggles?.relaxation?.value;

  const happinessScale = plannerToggles?.todayHappyScale?.value;
  const happyMoment = plannerToggles?.todayHappyMoment?.value;

  useEffect(() => {
    return () => {
      if (gamificationTimerRef.current) {
        clearTimeout(gamificationTimerRef.current);
      }
    };
  }, []);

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
    const newAnswer = e.target.value;
    const updatedQuestion = {
      question: dailyQuestionValue?.question,
      answer: newAnswer,
    };
    setDailyQuestionValue(updatedQuestion);
    updatePlanField("dailyQuestion", updatedQuestion);

    dispatch(setAnswer(newAnswer));

    if (isToday) {
      if (gamificationTimerRef.current) {
        clearTimeout(gamificationTimerRef.current);
      }
      gamificationTimerRef.current = window.setTimeout(() => {
        dispatch(addDailyQuestionPoints({ answer: newAnswer }));
      }, 500);
    }
  };

  useEffect(() => {
    setMoonColor(selectedTheme.name === "white");
  }, [selectedTheme]);

  useEffect(() => {
    const currentQuestion = dailyQuestionFromState?.trim()
      ? dailyQuestionFromState
      : planData.dailyQuestion?.question?.trim()
        ? planData.dailyQuestion.question
        : null;

    const currentAnswer = dailyAnswerFromState || planData.dailyQuestion?.answer || "";

    if (currentQuestion) {
      setDailyQuestionValue({
        question: currentQuestion,
        answer: currentAnswer,
      });
    } else if (currentAnswer) {
      setDailyQuestionValue((prev: { question: string | undefined; answer: string }) => ({
        ...prev,
        answer: currentAnswer,
      }));
    }
  }, [planData.dailyQuestion, dailyQuestionFromState, dailyAnswerFromState, dailyQuestionLoading]);

  const happyScaleInt = parseInt(happyScaleValue || "0", 10);

  const scaleItems = ["10", "9", "8", "7", "6", "5", "4", "3", "2", "1"];

  return (
    <div
      className="bg-[#fbfbfb] py-[45px] border-t border-b border-[#f1f1f157]"
      style={{
        background: selectedTheme.darkBottomBg,
        borderTopColor: selectedTheme.name === "black" ? "#f1f1f157" : "#EBEBEB",
        marginTop: isExercise ? 0 : 45,
      }}
    >
      {happinessScale && (
        <div className="mb-[71px] max-h-[83px] animate-scale-up-center" id="happinessScale">
          <div className="flex items-center gap-[23px] ml-5 mb-[41px] relative w-fit section-name max-md:justify-center max-md:-ml-5">
            {!moonColor && (
              <MoonIcon style={{ fill: "white", opacity: 0, width: "15px", height: "15px" }} />
            )}
            {moonColor && (
              <MoonIcon style={{ fill: "black", opacity: 0, width: "15px", height: "15px" }} />
            )}
            <span className="pl-5 tracking-[1px]">TODAY'S HAPPY SCALE</span>
            <Tooltip
              title={
                <div style={{ padding: "8px 12px" }}>
                  <div style={{ fontWeight: 600, marginBottom: "4px" }}>TODAY'S HAPPY SCALE</div>
                  <div style={{ fontSize: "12px" }}>
                    Select a number to indicate how happy you feel today.
                  </div>
                </div>
              }
              open={happyScaleInfoOpen}
              onClose={() => setHappyScaleInfoOpen(false)}
              placement="top"
              arrow
              PopperProps={{
                sx: {
                  "& .MuiTooltip-tooltip": {
                    backgroundColor: "#000",
                    color: "#fff",
                    fontSize: "11px",
                    maxWidth: "250px",
                    borderRadius: "4px",
                    padding: 0,
                  },
                  "& .MuiTooltip-arrow": {
                    color: "#000",
                  },
                },
              }}
            >
              <button
                className={`question-icon-btn max-md:hidden ${happyScaleInfoOpen ? "active-icon" : ""}`}
                id="doNotClose"
                onClick={(e) => {
                  e.preventDefault();
                  setHappyScaleInfoOpen(!happyScaleInfoOpen);
                }}
              />
            </Tooltip>
          </div>
          <div className="ml-[69px] flex flex-row-reverse items-center w-[576px] max-md:w-full max-md:max-w-full max-md:px-5 max-md:ml-0">
            {happyScaleInt <= 3 && <img src={happy} alt="smiley 10" className="max-w-[30px]" />}
            {happyScaleInt > 3 && <img src={happyGif} alt="smiley 10" className="max-w-[30px]" />}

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
                <Tooltip
                  title={
                    <div style={{ padding: "8px 12px" }}>
                      <div style={{ fontWeight: 600, marginBottom: "4px" }}>
                        TODAY'S HAPPY MOMENT
                      </div>
                      <div style={{ fontSize: "12px" }}>
                        Share a brief moment that made you happy today.
                      </div>
                    </div>
                  }
                  open={happyMomentInfoOpen}
                  onClose={() => setHappyMomentInfoOpen(false)}
                  placement="top"
                  arrow
                  PopperProps={{
                    sx: {
                      "& .MuiTooltip-tooltip": {
                        backgroundColor: "#000",
                        color: "#fff",
                        fontSize: "11px",
                        maxWidth: "250px",
                        borderRadius: "4px",
                        padding: 0,
                      },
                      "& .MuiTooltip-arrow": {
                        color: "#000",
                      },
                    },
                  }}
                >
                  <button
                    className={`question-icon-btn max-md:hidden ${happyMomentInfoOpen ? "active-icon" : ""}`}
                    id="doNotClose"
                    onClick={(e) => {
                      e.preventDefault();
                      setHappyMomentInfoOpen(!happyMomentInfoOpen);
                    }}
                  />
                </Tooltip>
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
            <Tooltip
              title={
                <div style={{ padding: "8px 12px" }}>
                  <div style={{ fontWeight: 600, marginBottom: "4px" }}>TODAY'S QUESTION</div>
                  <div style={{ fontSize: "12px" }}>
                    Answer a quick reflective question for today.
                  </div>
                </div>
              }
              open={todayQuestionInfoOpen}
              onClose={() => setTodayQuestionInfoOpen(false)}
              placement="top"
              arrow
              PopperProps={{
                sx: {
                  "& .MuiTooltip-tooltip": {
                    backgroundColor: "#000",
                    color: "#fff",
                    fontSize: "11px",
                    maxWidth: "250px",
                    borderRadius: "4px",
                    padding: 0,
                  },
                  "& .MuiTooltip-arrow": {
                    color: "#000",
                  },
                },
              }}
            >
              <button
                className={`question-icon-btn max-md:hidden ${todayQuestionInfoOpen ? "active-icon" : ""}`}
                style={{ marginLeft: -34, marginTop: 0 }}
                id="doNotClose"
                onClick={(e) => {
                  e.preventDefault();
                  setTodayQuestionInfoOpen(!todayQuestionInfoOpen);
                }}
              />
            </Tooltip>
            <div className="flex gap-[3px] max-md:flex-col max-md:gap-y-[10px] max-md:w-full max-md:pr-0">
              <span
                className="min-w-[150px] tracking-[1px] max-md:min-w-0"
                style={{ color: selectedTheme.text }}
              >
                TODAY'S QUESTION -
              </span>
              <span className="tracking-[0] max-md:w-full max-md:break-words">
                {dailyQuestionLoading ? "" : dailyQuestionValue?.question}
              </span>
            </div>
          </div>
          <ContentEditable
            id="todayQuestion"
            className="border-l-0 border-r-0 border-t-0 outline-none overflow-hidden font-sans border-b-[0.5px] border-b-[#e2e2e2] w-full max-w-full h-[22px] text-[#4e1f77] mt-[7px] p-0 min-h-[22px] inline-block overflow-y-hidden max-md:w-full"
            html={
              dailyQuestionValue?.answer?.replaceAll("\n", "<br>")?.replaceAll("undefined", "") ||
              ""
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
