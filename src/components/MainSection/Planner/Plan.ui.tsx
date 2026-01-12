import { useState, useRef, forwardRef, useMemo } from "react";
import Lottie from "lottie-react";
import * as animationData from "../../../assets/images/fireworks.json";

import styles from "./Plan.module.css";
import datePickerStyles from "./plannerComponents/DatePicker.module.css";
import LottieErrorBoundary from "../../ErrorBoundary/LottieErrorBoundary";
import anims from "./animations.module.css";

import plan from "@/assets/images/plan.svg";
import TodayIconNew from "../../../assets/images/goToTodayNew.svg?react";
import Tail from "../../../assets/images/chatArrow.svg?react";
import CloseDefault from "../../../assets/images/defaultClose.svg?react";
import LightModeActive from "../../../assets/images/light_mode_active.svg?react";
import LightModeInactive from "../../../assets/images/light_mode_inactive.svg?react";
import DarkModeActive from "../../../assets/images/dark_mode_moon_active.svg?react";
import DarkModeInactive from "../../../assets/images/dark_mode_moon_inactive.svg?react";
import loadingCat from "../../../assets/images/cat.gif";
import calendarIcon from "../../../assets/images/calendar.svg";

import DarkTopUI from "./plannerComponents/DarkTop.ui";
import DarkBottomUI from "./plannerComponents/DarkBottom.ui";
import MainThreeTodoUI from "./plannerComponents/MainThreeTodo.ui";
import DailyTodoUI from "./plannerComponents/DailyTodo.ui";
import MealsUI from "./plannerComponents/Meals.ui";
import WaterScaleUI from "./plannerComponents/WaterScale.ui";
import ExcersiceUI from "./plannerComponents/Excersice.ui";
import DatePickerUI from "./plannerComponents/DatePicker.ui";

import colorThemes, { type ColorTheme } from "../../../constants/themes";
import { years, monthNames } from "../../../constants/dates";

// Types
interface Todo {
  _id: string;
  text: string;
  checked: boolean;
}

interface PlanUIProps {
  visible?: boolean;
  togglePlan?: () => void;
  animation?: boolean;
  plannerCover?: boolean;
  plannerRef?: React.RefObject<HTMLDivElement | null>;
}

// Empty initial data with placeholder lines - will be populated from backend or user input
const INITIAL_PLAN_DATA = {
  mainThreeTodo: [
    { _id: "1", text: "", checked: false },
    { _id: "2", text: "", checked: false },
    { _id: "3", text: "", checked: false },
  ] as Todo[],
  dailyToDo: [
    { _id: "1", text: "", checked: false },
    { _id: "2", text: "", checked: false },
    { _id: "3", text: "", checked: false },
  ] as Todo[],
  excitedAbout: "",
  sleep: { hours: "", mood: "" },
  dreamsJournal: "",
  breakfast: [{ meal: "", calories: "" }],
  lunch: [{ meal: "", calories: "" }],
  dinner: [{ meal: "", calories: "" }],
  waterLevel: 0,
  exercise: false,
  meditation: false,
  relaxation: false,
  happyScale: "",
  happyMoment: "",
  gratefulFor: "",
  dailyQuestion: {
    question: "",
    answer: "",
  },
};

const DEFAULT_TOGGLES = {
  excitedAbout: { value: true },
  sleep: { value: true },
  sleepMood: { value: true },
  dreamsJournal: { value: true },
  mainThreeTodo: { value: true },
  dailyTodo: { value: true },
  breakfast: { value: true },
  lunch: { value: true },
  dinner: { value: true },
  water: { value: true },
  exercise: { value: true },
  meditaion: { value: true },
  relaxation: { value: true },
  todayHappyScale: { value: true },
  todayHappyMoment: { value: true },
  todayQuestion: { value: true },
  tonightGrateful: { value: true },
};

const PlanUI = forwardRef<HTMLDivElement, PlanUIProps>(({
  visible = true,
  togglePlan = () => { },
  animation = false,
  plannerCover = true,
  plannerRef: externalRef,
}, _ref) => {
  // Memoize animation data to prevent Lottie errors
  const safeAnimationData = useMemo(
    () => JSON.parse(JSON.stringify(animationData)),
    []
  );

  // Local state - no Redux
  const [planData, setPlanData] = useState(INITIAL_PLAN_DATA);
  const [plannerToggles] = useState(DEFAULT_TOGGLES);
  const [selectedTheme, setSelectedTheme] = useState<ColorTheme>(colorThemes[0] as ColorTheme);
  const [isToday, setIsToday] = useState(true);
  const [fetchingPlanner, setFetchingPlanner] = useState(false);
  const [isLoop, setIsLoop] = useState(false);
  const [isDailyLoop, setIsDailyLoop] = useState(false);
  const [isFire, setIsFire] = useState(false);
  const [wiggling] = useState(false);

  const plannerRef = useRef<HTMLDivElement>(null);
  const plannerBtnRef = useRef<HTMLButtonElement>(null);
  const plannerForm = useRef<HTMLFormElement>(null);
  const wiggleWiggle = useRef<SVGSVGElement>(null);

  const today = new Date();
  const [dateState, setDateState] = useState<{ day: number; month: string; year: number }>({
    day: today.getDate(),
    month: monthNames[today.getMonth()] as string,
    year: today.getFullYear(),
  });
  const [displayMonthsOrYears, setDisplayMonthsOrYears] = useState("months");
  const [currentDay, setCurrentDay] = useState(today.getDate());
  const [currentMonth, setCurrentMonth] = useState<string>(monthNames[today.getMonth()] as string);
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  const daysInMonths: Record<string, number> = {
    Jan: 31, Feb: 28, Mar: 31, Apr: 30, May: 31, Jun: 30,
    Jul: 31, Aug: 31, Sep: 30, Oct: 31, Nov: 30, Dec: 31,
  };

  const changeTheme = (theme: ColorTheme) => {
    setSelectedTheme({ ...theme });
  };

  const handleGoToToday = (e: React.MouseEvent) => {
    e.preventDefault();
    const now = new Date();
    setCurrentDay(now.getDate());
    setCurrentMonth(monthNames[now.getMonth()]);
    setCurrentYear(now.getFullYear());
    setDateState({
      day: now.getDate(),
      month: monthNames[now.getMonth()],
      year: now.getFullYear(),
    });
    setIsToday(true);
  };

  const handleToggleButton = () => {
    togglePlan();
  };

  const handleMobileCalendarButton = (e: React.MouseEvent) => {
    e.preventDefault();
    if (window.innerWidth > 768) return;
    const datePicker = document.querySelector("#datePickerSidebar");
    datePicker?.classList.toggle(datePickerStyles.datePickerHidden);
  };

  // Update plan data handlers
  const updatePlanField = (field: string, value: any) => {
    setPlanData((prev) => ({ ...prev, [field]: value }));
  };

  const handleMainFireworks = () => {
    const incomplete = planData.mainThreeTodo.find((todo) => !todo.checked);
    if (incomplete) return;
    setIsLoop(true);
    setTimeout(() => setIsLoop(false), 1000);
  };

  const handleDailyFireworks = () => {
    const incomplete = planData.dailyToDo.find((todo) => !todo.checked);
    if (incomplete) return;
    setIsDailyLoop(true);
    setTimeout(() => setIsDailyLoop(false), 1000);
  };

  // Handle date changes with loading animation
  const handleDateChange = () => {
    // Show loading animation when date changes
    setFetchingPlanner(true);
    
    // Simulate loading delay for the cat.gif animation
    setTimeout(() => {
      setFetchingPlanner(false);
      // Here you would typically fetch data for the new date
      // For now, we just reset to initial state
      setPlanData(INITIAL_PLAN_DATA);
    }, 800);
  };

  return (
    <div>
      {visible && (
        <div
          className={`${styles.planContainer} ${animation ? styles.scaleIn : styles.scaleOut}`}
          style={{
            color: selectedTheme.text,
            backgroundColor: "transparent",
            padding: plannerCover ? "0 0 0 48px" : 0,
            right: plannerCover ? "42px" : "-40px",
          }}
          ref={externalRef || plannerRef}
          id="planner"
        >
          {/* Loading Animation */}
          {fetchingPlanner && !isToday && (
            <div className={styles.loadingAnimWrapper}>
              <div className={styles.loadingAnim}>
                <img
                  className={`${styles.loader} ${anims.scaleUpCenter}`}
                  src={loadingCat}
                  alt="loading"
                />
              </div>
            </div>
          )}

          {/* Fireworks */}
          {(isLoop || isFire) && (
            <LottieErrorBoundary>
              <Lottie
                animationData={safeAnimationData}
                loop={isLoop}
                className={styles.fireworksAnim}
              />
            </LottieErrorBoundary>
          )}
          {isDailyLoop && (
            <LottieErrorBoundary>
              <Lottie
                animationData={safeAnimationData}
                loop={isDailyLoop}
                className={styles.fireworksAnimDailyTodo}
              />
            </LottieErrorBoundary>
          )}

          {/* Spirals - Removed/Hidden as requested */}
          {/* {plannerCover && (
            <div className={styles.spiral}>
              <Spirals />
            </div>
          )} */}

          {/* Previous Pages */}
          {plannerCover && (
            <>
              <div
                className={`${styles.previousPage} ${styles.prev3}`}
                style={{
                  background: selectedTheme.previousPageThree,
                  boxShadow: "0px 0px 11px #00000015",
                }}
              />
              <div
                className={`${styles.previousPage} ${styles.prev2}`}
                style={{
                  background: selectedTheme.previousPageTwo,
                  boxShadow: "0px 0px 11px #00000015",
                }}
              />
              <div
                className={styles.previousPage}
                style={{
                  background: selectedTheme.background,
                  boxShadow: "0px 0px 11px #00000015",
                }}
              />
            </>
          )}

          {/* Main Form */}
          <form
            className={styles.planner}
            style={{
              background: selectedTheme.background,
              boxShadow: "0px 0px 11px #00000015",
              top: "0",
              borderRadius: "19px 0 0 19px",
              overflowY: "scroll",
            }}
            ref={plannerForm}
          >
            {/* Mobile Calendar Button */}
            <button className={styles.mobileDateSelector} onClick={handleMobileCalendarButton}>
              <img src={calendarIcon} alt="calendar icon" />
            </button>

            {/* Top Section */}
            <div className={styles.topSection}>
              <div
                className={styles.dateDisplay}
                style={{ background: selectedTheme.dateContainerFill }}
              >
                <div className={styles.gradientDot}></div>
                <div className={styles.dateArticle}>
                  {dateState.month}<span>*</span>{dateState.day}<span>*</span>{dateState.year}
                </div>
                {!isToday && (
                  <button
                    className={styles.goToToday}
                    onClick={handleGoToToday}
                    id="doNotClose"
                  >
                    <div className={styles.goToTodayText}>
                      Go to today
                      <Tail className={styles.todayArrow} />
                    </div>
                    <TodayIconNew
                      id="doNotClose"
                      className={styles.todayIcon}
                      style={{ color: selectedTheme.text }}
                    />
                  </button>
                )}
              </div>

              {/* Theme Chooser */}
              <div className={styles.colorChooser}>
                <button
                  className={styles.colorButton}
                  style={{ background: "transparent" }}
                  onClick={(e) => {
                    e.preventDefault();
                    changeTheme(colorThemes[0] as ColorTheme);
                  }}
                >
                  {selectedTheme.name === "white" ? <LightModeActive /> : <LightModeInactive />}
                </button>
                <button
                  className={styles.colorButton}
                  style={{ background: "transparent" }}
                  onClick={(e) => {
                    e.preventDefault();
                    changeTheme(colorThemes[1] as ColorTheme);
                  }}
                >
                  {selectedTheme.name === "black" ? <DarkModeActive /> : <DarkModeInactive />}
                </button>
              </div>
            </div>

            <hr
              className={styles.underDate}
              style={{
                borderColor: selectedTheme.dateBorder,
                marginBottom:
                  !plannerToggles.sleep.value &&
                    !plannerToggles.sleepMood.value &&
                    !plannerToggles.excitedAbout.value
                    ? "30px"
                    : 0,
              }}
            />

            {/* Dark Top Section */}
            {(plannerToggles.excitedAbout.value ||
              plannerToggles.sleep.value ||
              plannerToggles.sleepMood.value ||
              plannerToggles.dreamsJournal.value) && (
                <DarkTopUI
                  styles={styles}
                  selectedTheme={selectedTheme}
                  planData={planData}
                  updatePlanField={updatePlanField}
                  plannerToggles={plannerToggles}
                />
              )}

            {/* Main Three Todo & Daily Todo */}
            <div style={{ height: "auto" }} className={styles.samji}>
              {plannerToggles.mainThreeTodo.value && (
                <MainThreeTodoUI
                  styles={styles}
                  selectedTheme={selectedTheme}
                  planData={planData}
                  updatePlanField={updatePlanField}
                  handleMainFireworks={handleMainFireworks}
                  setIsFire={setIsFire}
                  customClass={anims.scaleUpCenter}
                />
              )}

              {plannerToggles.dailyTodo.value && (
                <DailyTodoUI
                  styles={styles}
                  selectedTheme={selectedTheme}
                  planData={planData}
                  updatePlanField={updatePlanField}
                  handleDailyFireworks={handleDailyFireworks}
                  customClass={anims.scaleUpCenter}
                />
              )}
            </div>

            {/* Meals */}
            {(plannerToggles.breakfast.value ||
              plannerToggles.lunch.value ||
              plannerToggles.dinner.value) && (
                <MealsUI
                  styles={styles}
                  selectedTheme={selectedTheme}
                  planData={planData}
                  updatePlanField={updatePlanField}
                  plannerToggles={plannerToggles}
                />
              )}

            {/* Water Scale */}
            {plannerToggles.water.value && (
              <WaterScaleUI
                styles={styles}
                selectedTheme={selectedTheme}
                planData={planData}
                updatePlanField={updatePlanField}
                wiggling={wiggling}
                wiggleWiggle={wiggleWiggle}
                customClass={anims.scaleUpCenter}
              />
            )}

            {/* Exercise, Meditation, Relaxation */}
            {(plannerToggles.exercise.value ||
              plannerToggles.meditaion.value ||
              plannerToggles.relaxation.value) && (
                <ExcersiceUI
                  styles={styles}
                  selectedTheme={selectedTheme}
                  planData={planData}
                  updatePlanField={updatePlanField}
                  plannerToggles={plannerToggles}
                />
              )}

            {/* Dark Bottom Section */}
            {(plannerToggles.todayHappyScale.value ||
              plannerToggles.todayHappyMoment.value ||
              plannerToggles.todayQuestion.value) && (
                <DarkBottomUI
                  styles={styles}
                  selectedTheme={selectedTheme}
                  planData={planData}
                  updatePlanField={updatePlanField}
                  plannerToggles={plannerToggles}
                />
              )}
          </form>

          {/* Date Picker */}
          <DatePickerUI
            styles={styles}
            selectedTheme={selectedTheme}
            dateState={dateState}
            setDateState={setDateState}
            displayMonthsOrYears={displayMonthsOrYears}
            setDisplayMonthsOrYears={setDisplayMonthsOrYears}
            daysInMonths={daysInMonths}
            currentDay={currentDay}
            setCurrentDay={(day: number) => {
              setCurrentDay(day);
              if (!isToday) handleDateChange();
            }}
            currentMonth={currentMonth}
            setCurrentMonth={(month: string) => {
              setCurrentMonth(month);
              if (!isToday) handleDateChange();
            }}
            currentYear={currentYear}
            setCurrentYear={(year: number) => {
              setCurrentYear(year);
              if (!isToday) handleDateChange();
            }}
            monthNames={monthNames}
            years={years}
            setIsToday={setIsToday}
            plannerCover={plannerCover}
          />
        </div>
      )}

      {/* Toggle Button */}
      <button
        className={visible ? `${styles.closeButton} ${styles.planToggle}` : styles.planToggle}
        onClick={handleToggleButton}
        ref={plannerBtnRef}
      >
        {!visible && <img src={plan} alt="settings view toggle" id="doNotClose" />}
        {visible && (
          <div className={styles.closeDefaultButton} id="doNotClose">
            <CloseDefault className={styles.closeDefault} id="doNotClose" />
          </div>
        )}
      </button>
    </div>
  );
});

export default PlanUI;
