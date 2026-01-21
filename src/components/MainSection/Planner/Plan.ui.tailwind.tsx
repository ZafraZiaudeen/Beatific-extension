import { useState, useRef, forwardRef, useMemo, useEffect, useCallback } from "react";
import Lottie from "lottie-react";
import * as animationData from "../../../assets/images/fireworks.json";

import LottieErrorBoundary from "../../ErrorBoundary/LottieErrorBoundary";
import { useAppDispatch, useAppSelector } from "@/api/hooks";
import {
  initializePlanner,
  updatePlanDataField,
  setSelectedTheme as setThemeAction,
  setCurrentDate,
  goToToday as goToTodayAction,
} from "@/slices/plannerSlice";
import { fetchTodayPlanner, fetchPlannerByDate, savePlanner } from "@/actions/plannerAction";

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
import AnimatedSection from "./plannerComponents/AnimatedSection";
import Spirals from "./Spirals";

import colorThemes, { type ColorTheme } from "../../../constants/themes";
import { years, monthNames } from "../../../constants/dates";

interface PlanUIProps {
  togglePlan?: () => void;
  plannerRef?: React.RefObject<HTMLDivElement | null>;
}

const PlanUI = forwardRef<HTMLDivElement, PlanUIProps>(
  ({ togglePlan = () => {}, plannerRef: externalRef }, _ref) => {
    const dispatch = useAppDispatch();
    const planData = useAppSelector((state) => state.planner.planData);
    const plannerToggles = useAppSelector((state) => state.planner.plannerToggles);
    const reduxTheme = useAppSelector((state) => state.planner.selectedTheme);
    const isToday = useAppSelector((state) => state.planner.isToday);
    const currentDate = useAppSelector((state) => state.planner.currentDate);
    const visible = useAppSelector((state) => state.ui.planner.visible);
    const animation = useAppSelector((state) => state.ui.planner.animation);
    const plannerCover = useAppSelector((state) => state.settings.plannerCover);
    const coverColor = useAppSelector((state) => state.settings.coverColor);

    const safeAnimationData = useMemo(() => JSON.parse(JSON.stringify(animationData)), []);

    const [fetchingPlanner, setFetchingPlanner] = useState(false);
    const [isLoop, setIsLoop] = useState(false);
    const [isDailyLoop, setIsDailyLoop] = useState(false);
    const [isFire, setIsFire] = useState(false);
    const [winHeight, setWinHeight] = useState(window.innerHeight);

    const selectedTheme = useMemo(() => {
      const theme = colorThemes.find((t) => t.name === reduxTheme);
      return theme || colorThemes[0];
    }, [reduxTheme]);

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
    const [currentMonth, setCurrentMonth] = useState<string>(
      monthNames[today.getMonth()] as string
    );
    const [currentYear, setCurrentYear] = useState(today.getFullYear());

    const daysInMonths: Record<string, number> = {
      Jan: 31,
      Feb: 28,
      Mar: 31,
      Apr: 30,
      May: 31,
      Jun: 30,
      Jul: 31,
      Aug: 31,
      Sep: 30,
      Oct: 31,
      Nov: 30,
      Dec: 31,
    };

    useEffect(() => {
      dispatch(initializePlanner());
      dispatch(fetchTodayPlanner());
    }, [dispatch]);

    useEffect(() => {
      const handleResize = () => {
        setWinHeight(window.innerHeight);
      };
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
      setDateState(currentDate);
      setCurrentDay(currentDate.day);
      setCurrentMonth(currentDate.month);
      setCurrentYear(currentDate.year);
    }, [currentDate]);

    const changeTheme = (theme: ColorTheme) => {
      dispatch(setThemeAction(theme.name));
    };

    const handleGoToToday = (e: React.MouseEvent) => {
      e.preventDefault();
      dispatch(goToTodayAction());
      dispatch(fetchTodayPlanner());
    };

    const handleToggleButton = () => {
      setMobileCalendarOpen(false);
      togglePlan();
    };

    const [mobileCalendarOpen, setMobileCalendarOpen] = useState(false);

    const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const pendingChangesRef = useRef<Record<string, unknown>>({});

    const handleMobileCalendarButton = (e: React.MouseEvent) => {
      e.preventDefault();
      if (window.innerWidth > 768) return;
      setMobileCalendarOpen(!mobileCalendarOpen);
    };

    const debouncedSave = useCallback(
      (dateStr: string, field: string, value: unknown) => {
        pendingChangesRef.current = { ...pendingChangesRef.current, [field]: value };

        if (saveTimerRef.current) {
          clearTimeout(saveTimerRef.current);
        }
        saveTimerRef.current = setTimeout(() => {
          const changesData = pendingChangesRef.current;
          if (Object.keys(changesData).length > 0) {
            pendingChangesRef.current = {};
            dispatch(savePlanner({ date: dateStr, planData: changesData }));
          }
        }, 500);
      },
      [dispatch]
    );

    const flushPendingChanges = useCallback(() => {
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
        saveTimerRef.current = null;
      }
      const changesData = pendingChangesRef.current;
      if (Object.keys(changesData).length > 0) {
        const dateStr = planData.date;
        pendingChangesRef.current = {};
        dispatch(savePlanner({ date: dateStr, planData: changesData }));
      }
    }, [dispatch, planData.date]);

    useEffect(() => {
      return () => {
        flushPendingChanges();
      };
    }, [flushPendingChanges]);

    const updatePlanField = (field: string, value: unknown) => {
      dispatch(updatePlanDataField({ field: field as keyof typeof planData, value }));
      const dateStr = planData.date;
      debouncedSave(dateStr, field, value);
      window.dispatchEvent(new CustomEvent("togglesSaved"));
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

    const handleDateChange = (day: number, month: string, year: number) => {
      flushPendingChanges();

      setFetchingPlanner(true);

      dispatch(setCurrentDate({ day, month, year }));

      const monthIndex = Array.from(monthNames).indexOf(month as (typeof monthNames)[number]);
      const dateStr = `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

      dispatch(fetchPlannerByDate(dateStr)).finally(() => {
        setFetchingPlanner(false);
      });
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
            ${animation ? "animate-scale-in-br" : "animate-scale-out-br"}
            max-md:!p-0 max-md:!left-[5px] max-md:!right-0 max-md:!w-[calc(100%-5px)] max-md:!min-w-[calc(100%-5px)] max-md:!max-w-[calc(100%-5px)]
            max-md:!overflow-hidden max-md:!h-[calc(100vh-10px)] max-md:!bottom-[5px] max-md:!rounded-[19px] max-md:z-[10000]
          `}
            style={{
              color: selectedTheme.text,
              backgroundColor: plannerCover ? coverColor || "#9D9D9D" : "transparent",
              padding: plannerCover ? "0 59px 8px 48px" : 0,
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
                <div className="absolute top-1/2 -translate-y-1/2 -right-8 h-[80%] w-[87px] z-[1] flex items-center max-md:hidden">
                  <Spirals winHeight={winHeight} />
                </div>
                <div
                  className="w-8 absolute left-[1rem] top-0 rounded-l-[19px] animate-opacity max-md:hidden"
                  style={{
                    background: selectedTheme.previousPageThree,
                    boxShadow: "0px 0px 11px #00000015",
                    height: "calc(100% - 8px)",
                  }}
                />
                <div
                  className="w-8 absolute left-[2rem] top-0 rounded-l-[19px] animate-opacity max-md:hidden"
                  style={{
                    background: selectedTheme.previousPageTwo,
                    boxShadow: "0px 0px 11px #00000015",
                    height: "calc(100% - 8px)",
                  }}
                />
                <div
                  className="w-8 absolute left-[3rem] top-0 rounded-l-[19px] animate-opacity max-md:hidden"
                  style={{
                    background: selectedTheme.background,
                    boxShadow: "0px 0px 11px #00000015",
                    height: "calc(100% - 8px)",
                  }}
                />
              </>
            )}

            <form
              id="plannerForm"
              className={`
              pt-[14px] absolute left-16
              text-xs tracking-[0] text-black text-left
              overflow-y-auto transition-all duration-300 ease-in-out
              planner-scrollbar-hide w-[43.813rem] max-w-[43.813rem] overscroll-contain
              max-md:!w-full max-md:!max-w-full max-md:!min-w-full max-md:!h-full max-md:!left-0 max-md:!right-0 max-md:!rounded-[19px] max-md:!pb-20 max-md:!bottom-0
              ${plannerCover ? "rounded-[19px]" : "rounded-l-[19px]"}
            `}
              style={{
                background: selectedTheme.background,
                boxShadow: "0px 0px 11px #00000015",
                wordSpacing: "1px",
                height: "calc(100% - 8px)",
                top: plannerCover ? "0" : "4px",
              }}
              ref={plannerForm}
            >
              <button
                className={`hidden max-md:!flex justify-center items-center w-10 h-8 rounded-md border border-[#db5454] bg-white fixed top-[15%] z-[1000] font-semibold transition-all duration-300 ${mobileCalendarOpen ? "max-md:!right-[138px]" : "max-md:!right-0"}`}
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
                      background:
                        "linear-gradient(0deg, hsla(21, 88%, 45%, 1) 0%, hsla(49, 76%, 64%, 1) 70%)",
                    }}
                  />
                  <div className="uppercase flex items-center">
                    {dateState.month}
                    <span className="h-2 text-[#707070]">*</span>
                    {dateState.day}
                    <span className="h-2 text-[#707070]">*</span>
                    {dateState.year}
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
                    {selectedTheme.name === "white" ? (
                      <LightModeActive className="pointer-events-none" />
                    ) : (
                      <LightModeInactive className="pointer-events-none" />
                    )}
                  </button>
                  <button
                    className="w-6 h-6 rounded-full border-none outline-none bg-transparent relative"
                    style={{ background: "transparent" }}
                    onClick={(e) => {
                      e.preventDefault();
                      changeTheme(colorThemes[1] as ColorTheme);
                    }}
                  >
                    {selectedTheme.name === "black" ? (
                      <DarkModeActive className="pointer-events-none" />
                    ) : (
                      <DarkModeInactive className="pointer-events-none" />
                    )}
                  </button>
                </div>
              </div>

              <hr
                className="w-full border-t-[0.5px] max-md:hidden"
                style={{
                  borderColor: selectedTheme.dateBorder,
                }}
              />

              {((plannerToggles.excitedAbout?.value ?? true) ||
                (plannerToggles.sleep?.value ?? true) ||
                (plannerToggles.sleepMood?.value ?? true) ||
                (plannerToggles.dreamsJournal?.value ?? true)) && (
                <AnimatedSection
                  isVisible={
                    (plannerToggles.excitedAbout?.value ?? true) ||
                    (plannerToggles.sleep?.value ?? true) ||
                    (plannerToggles.sleepMood?.value ?? true) ||
                    (plannerToggles.dreamsJournal?.value ?? true)
                  }
                >
                  <DarkTopUI
                    styles={styles}
                    selectedTheme={selectedTheme}
                    planData={planData}
                    updatePlanField={updatePlanField}
                    plannerToggles={plannerToggles}
                  />
                </AnimatedSection>
              )}

              <div className="h-auto max-md:flex max-md:flex-col max-md:justify-center max-md:items-center">
                <AnimatedSection isVisible={plannerToggles.mainThreeTodo?.value ?? true}>
                  <MainThreeTodoUI
                    styles={styles}
                    selectedTheme={selectedTheme}
                    planData={planData}
                    updatePlanField={updatePlanField}
                    handleMainFireworks={handleMainFireworks}
                    setIsFire={setIsFire}
                    customClass="animate-scale-up-center"
                  />
                </AnimatedSection>

                <AnimatedSection isVisible={plannerToggles.dailyTodo?.value ?? true}>
                  <DailyTodoUI
                    styles={styles}
                    selectedTheme={selectedTheme}
                    planData={planData}
                    updatePlanField={updatePlanField}
                    handleDailyFireworks={handleDailyFireworks}
                    customClass="animate-scale-up-center"
                  />
                </AnimatedSection>
              </div>

              <AnimatedSection
                isVisible={
                  (plannerToggles.breakfast?.value ?? true) ||
                  (plannerToggles.lunch?.value ?? true) ||
                  (plannerToggles.dinner?.value ?? true)
                }
              >
                <MealsUI
                  styles={styles}
                  selectedTheme={selectedTheme}
                  planData={planData}
                  updatePlanField={updatePlanField}
                  plannerToggles={plannerToggles}
                />
              </AnimatedSection>

              <AnimatedSection isVisible={plannerToggles.water?.value ?? true}>
                <WaterScaleUI
                  styles={styles}
                  selectedTheme={selectedTheme}
                  planData={planData}
                  updatePlanField={updatePlanField}
                  wiggleWiggle={wiggleWiggle}
                  customClass="animate-scale-up-center"
                />
              </AnimatedSection>

              <AnimatedSection
                isVisible={
                  (plannerToggles.exercise?.value ?? true) ||
                  (plannerToggles.meditaion?.value ?? true) ||
                  (plannerToggles.relaxation?.value ?? true)
                }
              >
                <ExcersiceUI
                  styles={styles}
                  selectedTheme={selectedTheme}
                  planData={planData}
                  updatePlanField={updatePlanField}
                  plannerToggles={plannerToggles}
                />
              </AnimatedSection>

              <AnimatedSection
                isVisible={
                  (plannerToggles.todayHappyScale?.value ?? true) ||
                  (plannerToggles.todayHappyMoment?.value ?? true) ||
                  (plannerToggles.todayQuestion?.value ?? true)
                }
              >
                <DarkBottomUI
                  styles={styles}
                  selectedTheme={selectedTheme}
                  planData={planData}
                  updatePlanField={updatePlanField}
                  plannerToggles={plannerToggles}
                />
              </AnimatedSection>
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
                const monthIndex = Array.from(monthNames).indexOf(
                  currentMonth as (typeof monthNames)[number]
                );
                const newDateStr = `${currentYear}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                const currentPlanDate = planData.date?.split("T")[0];
                if (newDateStr !== currentPlanDate) {
                  handleDateChange(day, currentMonth, currentYear);
                }
              }}
              currentMonth={currentMonth}
              setCurrentMonth={(month: string) => {
                setCurrentMonth(month);
                const monthIndex = Array.from(monthNames).indexOf(
                  month as (typeof monthNames)[number]
                );
                const newDateStr = `${currentYear}-${String(monthIndex + 1).padStart(2, "0")}-${String(currentDay).padStart(2, "0")}`;
                const currentPlanDate = planData.date?.split("T")[0];
                if (newDateStr !== currentPlanDate) {
                  handleDateChange(currentDay, month, currentYear);
                }
              }}
              currentYear={currentYear}
              setCurrentYear={(year: number) => {
                setCurrentYear(year);
                const monthIndex = Array.from(monthNames).indexOf(
                  currentMonth as (typeof monthNames)[number]
                );
                const newDateStr = `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(currentDay).padStart(2, "0")}`;
                const currentPlanDate = planData.date?.split("T")[0];
                if (newDateStr !== currentPlanDate) {
                  handleDateChange(currentDay, currentMonth, year);
                }
              }}
              monthNames={monthNames}
              years={years}
              plannerCover={plannerCover}
              mobileVisible={mobileCalendarOpen}
            />
          </div>
        )}

        <button
          className={`
          absolute right-[15px] bottom-[5px] m-[5px] bg-none border-none cursor-pointer h-[26px] rounded-[5px]
          ${visible ? "max-md:!absolute max-md:!top-[10px] max-md:!right-[5px] max-md:!bottom-auto max-md:!z-[10001]" : ""}
          ${visible ? "transition-all duration-300 transform scale-100" : ""}
        `}
          onClick={handleToggleButton}
          ref={plannerBtnRef}
        >
          {!visible && (
            <img
              src={plan}
              alt="settings view toggle"
              id="doNotClose"
              className="h-[25.74px] w-[19px]"
            />
          )}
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
  }
);

export default PlanUI;
