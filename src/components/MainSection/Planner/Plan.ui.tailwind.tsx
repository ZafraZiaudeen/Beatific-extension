import { useState, useRef, forwardRef, useMemo } from "react";
import Lottie from "lottie-react";
import * as animationData from "../../../assets/images/fireworks.json";

import LottieErrorBoundary from "../../ErrorBoundary/LottieErrorBoundary";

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

import DarkTopUI from "./plannerComponents/DarkTop.ui.tailwind";
import DarkBottomUI from "./plannerComponents/DarkBottom.ui.tailwind";
import MainThreeTodoUI from "./plannerComponents/MainThreeTodo.ui.tailwind";
import DailyTodoUI from "./plannerComponents/DailyTodo.ui.tailwind";
import MealsUI from "./plannerComponents/Meals.ui.tailwind";
import WaterScaleUI from "./plannerComponents/WaterScale.ui.tailwind";
import ExcersiceUI from "./plannerComponents/Excersice.ui.tailwind";
import DatePickerUI from "./plannerComponents/DatePicker.ui.tailwind";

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
  const safeAnimationData = useMemo(
    () => JSON.parse(JSON.stringify(animationData)),
    []
  );

  const [planData, setPlanData] = useState(INITIAL_PLAN_DATA);
  const [plannerToggles] = useState(DEFAULT_TOGGLES);
  const [selectedTheme, setSelectedTheme] = useState<ColorTheme>(colorThemes[0] as ColorTheme);
  const [isToday, setIsToday] = useState(true);
  const [fetchingPlanner, setFetchingPlanner] = useState(false);
  const [isLoop, setIsLoop] = useState(false);
  const [isDailyLoop, setIsDailyLoop] = useState(false);
  const [isFire, setIsFire] = useState(false);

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
    setMobileCalendarOpen(false);
    togglePlan();
  };

  const [mobileCalendarOpen, setMobileCalendarOpen] = useState(false);

  const handleMobileCalendarButton = (e: React.MouseEvent) => {
    e.preventDefault();
    if (window.innerWidth > 768) return;
    setMobileCalendarOpen(!mobileCalendarOpen);
  };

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

  const handleDateChange = () => {
    setFetchingPlanner(true);
    
    setTimeout(() => {
      setFetchingPlanner(false);
      // Here you would typically fetch data for the new date
      // For now, we just reset to initial state
      setPlanData(INITIAL_PLAN_DATA);
    }, 800);
  };

  const styles: Record<string, string> = {};

  return (
    <div>
      {visible && (
        <div
          className={`
            transition-all duration-300 ease-in-out z-[999]
            w-[60rem] max-w-[60rem] min-w-[50.875rem]
            absolute bottom-[45px] rounded-[19px]
            ${animation ? 'animate-scale-in-br' : 'animate-scale-out-br'}
            max-md:!p-0 max-md:!left-[5px] max-md:!right-0 max-md:!w-[calc(100%-5px)] max-md:!min-w-[calc(100%-5px)] max-md:!max-w-[calc(100%-5px)]
            max-md:!overflow-hidden max-md:!h-[calc(100vh-10px)] max-md:!bottom-[5px] max-md:!rounded-[19px] max-md:z-[10000]
          `}
          style={{
            color: selectedTheme.text,
            backgroundColor: "transparent",
            padding: plannerCover ? "0 0 0 48px" : 0,
            right: plannerCover ? "42px" : "-40px",
            height: "calc(100% - 65px)",
          }}
          ref={externalRef || plannerRef}
          id="planner"
        >
          {fetchingPlanner && !isToday && (
            <div className="absolute w-full h-full bg-white/50 flex justify-center items-center z-[9] backdrop-blur-sm rounded-[20px]">
              <div className="flex scale-[0.4]">
                <img
                  className="w-[400px] -ml-[70%] animate-scale-up-center"
                  src={loadingCat}
                  alt="loading"
                />
              </div>
            </div>
          )}

          {(isLoop || isFire) && (
            <LottieErrorBoundary>
              <Lottie
                animationData={safeAnimationData}
                loop={isLoop}
                className="w-[400px] h-[400px] absolute top-[60px] left-[112px] z-[99]"
              />
            </LottieErrorBoundary>
          )}
          {isDailyLoop && (
            <LottieErrorBoundary>
              <Lottie
                animationData={safeAnimationData}
                loop={isDailyLoop}
                className="w-[400px] h-[400px] absolute top-[260px] left-[112px]"
              />
            </LottieErrorBoundary>
          )}

          {plannerCover && (
            <>
              <div
                className="h-full w-8 absolute left-[1rem] top-0 rounded-l-[19px] animate-opacity max-md:hidden"
                style={{
                  background: selectedTheme.previousPageThree,
                  boxShadow: "0px 0px 11px #00000015",
                }}
              />
              <div
                className="h-full w-8 absolute left-[2rem] top-0 rounded-l-[19px] animate-opacity max-md:hidden"
                style={{
                  background: selectedTheme.previousPageTwo,
                  boxShadow: "0px 0px 11px #00000015",
                }}
              />
              <div
                className="h-full w-8 absolute left-[3rem] top-0 rounded-l-[19px] animate-opacity max-md:hidden"
                style={{
                  background: selectedTheme.background,
                  boxShadow: "0px 0px 11px #00000015",
                }}
              />
            </>
          )}

          <form
            id="plannerForm"
            className={`
              h-full pt-[14px] rounded-l-[19px] absolute left-16 top-0
              text-xs tracking-[0] text-black text-left
              overflow-y-auto transition-all duration-300 ease-in-out
              planner-scrollbar-hide planner-form-width overscroll-contain
              max-md:!w-full max-md:!max-w-full max-md:!min-w-full max-md:!h-full max-md:!left-0 max-md:!right-0 max-md:!rounded-[19px] max-md:!pb-20 max-md:!bottom-0
            `}
            style={{
              background: selectedTheme.background,
              boxShadow: "0px 0px 11px #00000015",
              wordSpacing: "1px",
            }}
            ref={plannerForm}
          >
            <button 
              className={`hidden max-md:!flex justify-center items-center w-10 h-8 rounded-md border border-[#db5454] bg-white fixed top-[15%] z-[1000] font-semibold transition-all duration-300 ${mobileCalendarOpen ? 'max-md:!right-[138px]' : 'max-md:!right-0'}`}
              onClick={handleMobileCalendarButton}
              type="button"
            >
              <img src={calendarIcon} alt="calendar icon" className="w-5 h-5" />
            </button>

            <div className="flex pb-[14px] justify-between max-md:flex-row max-md:flex-wrap max-md:px-4">
              <div
                className="text-[10px] ml-[51px] mt-[14px] w-[180px] h-7 rounded-full flex items-center gap-6 mb-[14px] text-white tracking-[3px] relative max-md:ml-0"
                style={{ background: selectedTheme.dateContainerFill }}
              >
                <div 
                  className="w-[13px] h-[13px] rounded-full ml-[10px]"
                  style={{
                    background: "linear-gradient(0deg, hsla(21, 88%, 45%, 1) 0%, hsla(49, 76%, 64%, 1) 70%)"
                  }}
                />
                <div className="uppercase flex items-center">
                  {dateState.month}<span className="h-2 text-[#707070]">*</span>{dateState.day}<span className="h-2 text-[#707070]">*</span>{dateState.year}
                </div>
                {!isToday && (
                  <button
                    className="w-[35px] h-7 bg-transparent text-black border border-[#d9d9d9] absolute font-quicksand -right-16 text-[10px] rounded-full flex justify-center items-center tracking-[3px] outline-none transition-all duration-300 ease-in-out hover:bg-black group"
                    onClick={handleGoToToday}
                    id="doNotClose"
                  >
                    <div className="hidden opacity-0 transition-all duration-300 group-hover:opacity-100 fixed bg-black text-white -top-4 left-[340px] p-2 w-[75px] tracking-[0] rounded-tl rounded-tr rounded-bl text-left">
                      Go to today
                      <Tail className="transform -scale-x-100 absolute -bottom-[15px] -left-[2px] h-[15px]" />
                    </div>
                    <TodayIconNew
                      id="doNotClose"
                      className="pointer-events-none group-hover:text-white"
                      style={{ color: selectedTheme.text }}
                    />
                  </button>
                )}
              </div>

              <div className="flex items-center ml-[30px] gap-4 mr-12 max-md:mr-0 max-md:ml-0">
                <button
                  className="w-6 h-6 rounded-full border-none outline-none bg-transparent relative"
                  style={{ background: "transparent" }}
                  onClick={(e) => {
                    e.preventDefault();
                    changeTheme(colorThemes[0] as ColorTheme);
                  }}
                >
                  {selectedTheme.name === "white" ? <LightModeActive className="pointer-events-none" /> : <LightModeInactive className="pointer-events-none" />}
                </button>
                <button
                  className="w-6 h-6 rounded-full border-none outline-none bg-transparent relative"
                  style={{ background: "transparent" }}
                  onClick={(e) => {
                    e.preventDefault();
                    changeTheme(colorThemes[1] as ColorTheme);
                  }}
                >
                  {selectedTheme.name === "black" ? <DarkModeActive className="pointer-events-none" /> : <DarkModeInactive className="pointer-events-none" />}
                </button>
              </div>
            </div>

            <hr
              className="w-full border-t-[0.5px] max-md:hidden"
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

            <div className="h-auto max-md:flex max-md:flex-col max-md:justify-center max-md:items-center">
              {plannerToggles.mainThreeTodo.value && (
                <MainThreeTodoUI
                  styles={styles}
                  selectedTheme={selectedTheme}
                  planData={planData}
                  updatePlanField={updatePlanField}
                  handleMainFireworks={handleMainFireworks}
                  setIsFire={setIsFire}
                  customClass="animate-scale-up-center"
                />
              )}

              {plannerToggles.dailyTodo.value && (
                <DailyTodoUI
                  styles={styles}
                  selectedTheme={selectedTheme}
                  planData={planData}
                  updatePlanField={updatePlanField}
                  handleDailyFireworks={handleDailyFireworks}
                  customClass="animate-scale-up-center"
                />
              )}
            </div>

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

            {plannerToggles.water.value && (
              <WaterScaleUI
                styles={styles}
                selectedTheme={selectedTheme}
                planData={planData}
                updatePlanField={updatePlanField}
                wiggleWiggle={wiggleWiggle}
                customClass="animate-scale-up-center"
              />
            )}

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
            mobileVisible={mobileCalendarOpen}
          />
        </div>
      )}

      <button
        className={`
          absolute right-[15px] bottom-[5px] m-[5px] bg-none border-none cursor-pointer h-[26px] rounded-[5px]
          ${visible ? 'max-md:!absolute max-md:!top-[10px] max-md:!right-[5px] max-md:!bottom-auto max-md:!z-[10001]' : ''}
          ${visible ? 'transition-all duration-300 transform scale-100' : ''}
        `}
        onClick={handleToggleButton}
        ref={plannerBtnRef}
      >
        {!visible && <img src={plan} alt="settings view toggle" id="doNotClose" className="h-[25.74px] w-[19px]" />}
        {visible && (
          <div 
            className="w-6 h-6 rounded-full cursor-pointer bg-white flex justify-center items-center transition-all duration-300 hover:bg-black group shadow-md max-md:shadow-lg" 
            id="doNotClose"
          >
            <CloseDefault className="max-w-6 max-h-6 group-hover:text-white" id="doNotClose" />
          </div>
        )}
      </button>
    </div>
  );
});

export default PlanUI;
