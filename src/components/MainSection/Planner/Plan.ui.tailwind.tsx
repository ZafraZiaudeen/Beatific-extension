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
  setOfflineStatus,
  setPendingChangesCount,
} from "@/slices/plannerSlice";
import {
  fetchTodayPlanner,
  fetchPlannerByDate,
  savePlanner,
  syncPendingChanges,
  initializeOfflineSync,
} from "@/actions/plannerAction";
import PlannerService from "@/services/plannerService";

import DarkTopUI from "./plannerComponents/DarkTop.ui.tailwind";
import DarkBottomUI from "./plannerComponents/DarkBottom.ui.tailwind";
import MainThreeTodoUI from "./plannerComponents/MainThreeTodo.ui.tailwind";
import DailyTodoUI from "./plannerComponents/DailyTodo.ui.tailwind";
import MealsUI from "./plannerComponents/Meals.ui.tailwind";
import WaterScaleUI from "./plannerComponents/WaterScale.ui.tailwind";
import ExcersiceUI from "./plannerComponents/Excersice.ui.tailwind";
import DatePickerUI from "./plannerComponents/DatePicker.ui.tailwind";
import AnimatedSection from "./plannerComponents/AnimatedSection";

import PlannerLoading from "./plannerComponents/PlannerLoading";
import PlannerBinders from "./plannerComponents/PlannerBinders";
import PlannerHeader from "./plannerComponents/PlannerHeader";
import PlannerToggleButton from "./plannerComponents/PlannerToggleButton";

import colorThemes, { type ColorTheme } from "../../../constants/themes";
import { years, monthNames, daysInMonths } from "../../../constants/dates";

interface PlanUIProps {
  togglePlan?: () => void;
  plannerRef?: React.RefObject<HTMLDivElement | null>;
}

const PlanUI = forwardRef<HTMLDivElement, PlanUIProps>(
  ({ togglePlan = () => {}, plannerRef: externalRef }, ref) => {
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

    useEffect(() => {
      dispatch(initializePlanner());
      dispatch(fetchTodayPlanner());

      dispatch(
        initializeOfflineSync({
          onOnline: () => {
            console.log("[Plan] Device back online, syncing...");
            dispatch(setOfflineStatus(false));
            dispatch(syncPendingChanges()).then(() => {
              dispatch(fetchTodayPlanner());
            });
          },
          onOffline: () => {
            console.log("[Plan] Device went offline");
            dispatch(setOfflineStatus(true));
          },
        })
      );

      dispatch(setPendingChangesCount(PlannerService.getPendingChangesCount()));

      return () => {
        PlannerService.cleanup();
      };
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
      (dateStr: string, field: string, value: unknown, immediate: boolean = false) => {
        pendingChangesRef.current = { ...pendingChangesRef.current, [field]: value };

        if (saveTimerRef.current) {
          clearTimeout(saveTimerRef.current);
        }

        if (immediate) {
          const changesData = pendingChangesRef.current;
          if (Object.keys(changesData).length > 0) {
            pendingChangesRef.current = {};
            dispatch(savePlanner({ date: dateStr, planData: changesData }));
          }
          return;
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

    const updatePlanField = (field: string, value: unknown, immediate: boolean = false) => {
      dispatch(updatePlanDataField({ field: field as keyof typeof planData, value }));
      const dateStr = planData.date;
      debouncedSave(dateStr, field, value, immediate);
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
            ref={ref || externalRef || plannerRef}
            id="planner"
          >
            <PlannerLoading fetchingPlanner={fetchingPlanner} isToday={isToday} />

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

            <PlannerBinders
              plannerCover={plannerCover}
              winHeight={winHeight}
              selectedTheme={selectedTheme}
            />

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
                color: selectedTheme.text,
                boxShadow: "0px 0px 11px #00000015",
                wordSpacing: "1px",
                height: "calc(100% - 8px)",
                top: plannerCover ? "0" : "4px",
              }}
              ref={plannerForm}
            >
              <PlannerHeader
                selectedTheme={selectedTheme}
                dateState={dateState}
                isToday={isToday}
                handleGoToToday={handleGoToToday}
                changeTheme={changeTheme}
                mobileCalendarOpen={mobileCalendarOpen}
                handleMobileCalendarButton={handleMobileCalendarButton}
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

              <div className="h-auto max-md:flex max-md:flex-col max-md:justify-center max-md:items-stretch max-md:w-full">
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
                    plannerToggles={plannerToggles}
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
                handleDateChange(day, currentMonth, currentYear);
              }}
              currentMonth={currentMonth}
              setCurrentMonth={(month: string) => {
                setCurrentMonth(month);
                handleDateChange(currentDay, month, currentYear);
              }}
              currentYear={currentYear}
              setCurrentYear={(year: number) => {
                setCurrentYear(year);
                handleDateChange(currentDay, currentMonth, year);
              }}
              monthNames={monthNames}
              years={years}
              plannerCover={plannerCover}
              mobileVisible={mobileCalendarOpen}
            />
          </div>
        )}

        <PlannerToggleButton
          visible={visible}
          handleToggleButton={handleToggleButton}
          buttonRef={plannerBtnRef}
        />
      </div>
    );
  }
);

export default PlanUI;
