import React, { useState, useEffect } from "react";
import ContentEditable from "react-contenteditable";
import anims from "../animations.module.css";
import localStyles from "./DarkBottom.module.css";
import smallPinkTick from "../../../../assets/images/smallPinkTick.svg";
import happy from "../../../../assets/images/happy.png";
import sad from "../../../../assets/images/sad.png";
import sadGif from "../../../../assets/images/sad.gif";
import happyGif from "../../../../assets/images/happy.gif";

// Moon SVG component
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
  styles: externalStyles,
  selectedTheme,
  planData,
  updatePlanField,
  plannerToggles,
}: DarkBottomUIProps) {
  const styles = { ...externalStyles, ...localStyles };
  const happyScaleValue = planData.happyScale || "";
  const happyMomentValue = planData.happyMoment || "";
  
  // Initialize with a random question if none exists
  const [dailyQuestionValue, setDailyQuestionValue] = useState(() => {
    if (planData.dailyQuestion?.question?.trim()) {
      return planData.dailyQuestion;
    }
    // Pick a random question from the array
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

  const [happinessScaleClass, setHappinessScaleClass] = useState(
    plannerToggles?.todayHappyScale?.value
      ? `${styles.happinessScale} ${anims.scaleUpCenter}`
      : `${styles.happinessScale} ${anims.scaleOutCenter}`
  );
  const [happyMomentClass, setHappyMomentClass] = useState(
    plannerToggles?.todayHappyMoment?.value
      ? `${styles.excitedAboutToday} ${anims.scaleUpCenter}`
      : `${styles.excitedAboutToday} ${anims.scaleOutCenter}`
  );
  const [dailyQuestionClass, setDailyQuestionClass] = useState(
    plannerToggles?.todayQuestion?.value
      ? `${styles.dailyQuestion} ${anims.scaleUpCenter}`
      : `${styles.dailyQuestion} ${anims.scaleOutCenter}`
  );

  useEffect(() => {
    setHappinessScaleClass(
      plannerToggles?.todayHappyScale?.value
        ? `${styles.happinessScale} ${anims.scaleUpCenter}`
        : `${styles.happinessScale} ${anims.scaleOutCenter}`
    );
    setHappyMomentClass(
      plannerToggles?.todayHappyMoment?.value
        ? `${styles.excitedAboutToday} ${anims.scaleUpCenter}`
        : `${styles.excitedAboutToday} ${anims.scaleOutCenter}`
    );
    setDailyQuestionClass(
      plannerToggles?.todayQuestion?.value
        ? `${styles.dailyQuestion} ${anims.scaleUpCenter}`
        : `${styles.dailyQuestion} ${anims.scaleOutCenter}`
    );
  }, [plannerToggles, styles.happinessScale, styles.excitedAboutToday, styles.dailyQuestion]);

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

  // Create scale items 10 to 1
  const scaleItems = ["10", "9", "8", "7", "6", "5", "4", "3", "2", "1"];

  return (
    <div
      className={styles.darkBottom}
      style={{
        background: selectedTheme.darkBottomBg,
        borderTopColor:
          selectedTheme.name === "black" ? "#f1f1f157" : "#EBEBEB",
        marginTop: isExercise ? 0 : 45,
      }}
    >
      {happinessScale && (
        <div className={happinessScaleClass} id="happinessScale">
          <div className={`${styles.labelSection} ${styles.sectionName}`}>
            {!moonColor && <Moon fill="white" style={{ opacity: 0 }} />}
            {moonColor && <Moon fill="black" style={{ opacity: 0 }} />}
            <span className={styles.happyScaleLabel}>TODAY'S HAPPY SCALE</span>
            <button className={styles.questionIconButton} id="doNotClose" />
          </div>
          <div className={styles.happinessChecks}>
            {happyScaleInt <= 3 && (
              <img src={happy} alt="smiley 10" className={styles.smiley} />
            )}
            {happyScaleInt > 3 && (
              <img src={happyGif} alt="smiley 10" className={styles.smileyAnim} />
            )}

            {scaleItems.map((num) => (
              <React.Fragment key={num}>
                <hr
                  className={styles.betweenChecks}
                  style={{ background: selectedTheme.happyHrBg }}
                />
                <input
                  type="radio"
                  name="happyScale"
                  id={`happyScale${num}`}
                  value={num}
                  checked={happyScaleValue === num}
                  onChange={handleHappyScaleChange}
                />
                <div className={styles.labelArea}>
                  <img
                    style={{
                      visibility: happyScaleValue === num ? "visible" : "hidden",
                    }}
                    src={smallPinkTick}
                    alt="small Pink tick"
                  />
                  <label
                    style={{
                      boxShadow:
                        happyScaleValue === num ? "0px 3px 3px #FF8BD0" : "",
                      backgroundColor: SCALE_COLORS[num],
                    }}
                    htmlFor={`happyScale${num}`}
                  >
                    {num}
                  </label>
                </div>
              </React.Fragment>
            ))}

            <hr
              className={styles.betweenChecks}
              style={{ background: selectedTheme.happyHrBg }}
            />

            {(happyScaleInt === 0 || happyScaleInt >= 3) && (
              <img src={sad} alt="smiley 1" className={styles.smiley} />
            )}
            {happyScaleInt > 0 && happyScaleInt < 3 && (
              <img src={sadGif} alt="smiley 1" className={styles.smileyAnim} />
            )}
          </div>
        </div>
      )}

      <div className={styles.gratefulForAndOther}>
        {happyMoment && (
          <div className={styles.cardWrapper} style={{ marginLeft: 0 }}>
            <div
              className={happyMomentClass}
              style={{
                borderColor: selectedTheme.darkBorder,
                backgroundColor: selectedTheme.background,
              }}
              id="happyMomentSection"
            >
              <div className={styles.sectionName}>
                <span style={{ color: selectedTheme.text }}>
                  TODAY'S HAPPY MOMENT
                </span>
                <button className={styles.questionIconButton} id="doNotClose" />
              </div>
              <ContentEditable
                id="excitedAboutToday2"
                className={styles.excitedAboutInput}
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
          <div className={dailyQuestionClass}>
            <div className={`${styles.sectionName} dailyQuestionSectionName`}>
              <button
                style={{ marginLeft: -34, marginTop: 0 }}
                className={styles.questionIconButton}
                id="doNotClose"
              />
              <div className={styles.dailyQuestionRow}>
                <span
                  style={{ color: selectedTheme.text }}
                  className={styles.todayQuestionLabel}
                >
                  TODAY'S QUESTION -
                </span>
                <span style={{ letterSpacing: 0 }}>
                  {dailyQuestionValue?.question}
                </span>
              </div>
            </div>
            <ContentEditable
              id="todayQuestion"
              className={styles.excitedAboutInput}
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

