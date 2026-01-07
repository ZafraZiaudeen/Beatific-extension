import { useState, useEffect, useRef } from "react";
import Lottie from "lottie-react";

import Settings from "./Settings/Settings";
import DailyQuestion from "./DailyQuestion/DailyQuestion";
import Plan from "./Plan/Plan";
import WeatherTime from "./WeatherTime/WeatherTime";
import QuoteOrBible from "./QuoteOrBible/QuoteOrBible";
import RelaxSounds from "./RelaxSounds/RelaxSounds";
import Chat from "./Chat/Chat";
import FeaturesPopup from "./FeaturesPopup/FeaturesPopup";
import LearnPopup from "./LearnPopup/LearnPopup";
import LabelPopup from "./LabelPopup/LabelPopup";
import Gamification from "./Gamification/Gamification";

// Assets
import spacemanAnimation from "@/assets/spaceman.json";

interface MainSectionProps {
  setUser?: (user: any) => void;
  isLoggedIn?: boolean;
  wantToSignUp?: boolean;
  today?: string;
  todayParsed?: string;
  tomorrowDate?: string;
  tomorrowDateParsed?: string;
  yyyy?: number;
  mm?: string;
  dd?: number;
  dailyQuestion?: any;
  setDailyQuestion?: (question: any) => void;
  getImage?: () => void;
  fetchQuestion?: () => void;
}

const MainSection: React.FC<MainSectionProps> = ({
  setUser,
  isLoggedIn,
  wantToSignUp,
  today,
  todayParsed,
  tomorrowDate,
  tomorrowDateParsed,
  yyyy,
  mm,
  dd,
  dailyQuestion,
  setDailyQuestion,
  getImage,
  fetchQuestion,
}) => {
  // State
  const [answerToDailyQuestion, setAnswerToDailyQuestion] = useState("");
  const [plannerVisible, setPlannerVisible] = useState(false);
  const [settingsVisible, setSettingsVisible] = useState(false);
  const [chatVisible, setChatVisible] = useState(false);
  const [relaxSoundsVisible, setRelaxSoundsVisible] = useState(false);
  const [progressBarVisible, setProgressBarVisible] = useState(false);
  const [hide, setHide] = useState(false);
  const [faded, setFaded] = useState(false);
  const [resendAnimating, setResendAnimating] = useState(false);

  // Display toggles from localStorage
  const [displayTime, setDisplayTime] = useState(
    JSON.parse(localStorage.getItem("showTime") || "true")
  );
  const [displayWeather, setDisplayWeather] = useState(
    JSON.parse(localStorage.getItem("showWeather") || "true")
  );
  const [displayQuestion, setDisplayQuestion] = useState(
    JSON.parse(localStorage.getItem("showQuestion") || "true")
  );
  const [displayCalories, setDisplayCalories] = useState(
    JSON.parse(localStorage.getItem("showCalories") || "true")
  );
  const [twentyFourHours, setTwentyFourHours] = useState(
    JSON.parse(localStorage.getItem("twentyFourHours") || "true")
  );
  const [quoteOrBible, setQuoteOrBible] = useState(
    localStorage.getItem("showQuoteOrBible") || "quote"
  );
  const [gamification, setGamification] = useState(
    JSON.parse(localStorage.getItem("gamification") || "true")
  );
  const [autoPushToTomorrow, setAutoPushToTomorrow] = useState(
    JSON.parse(localStorage.getItem("autoPushToTomorrow") || "true")
  );
  const [plannerCover, togglePlannerCover] = useState(
    JSON.parse(localStorage.getItem("plannerCover") || "true")
  );

  const [plannerToggles, setPlannerToggles] = useState({
    excitedAbout: { text: "Grateful For", value: true },
    sleep: { text: "Sleep", value: true },
    sleepMood: { text: "Sleep Mood", value: true },
    mainThreeTodo: { text: "Main Three Todo", value: true },
    dailyTodo: { text: "Daily To do", value: true },
    calories: { text: "Calories", value: true },
    breakfast: { text: "Breakfast", value: true },
    lunch: { text: "Lunch", value: true },
    dinner: { text: "Dinner", value: true },
    water: { text: "Water", value: true },
    exercise: { text: "Exercise", value: true },
    meditaion: { text: "Meditation", value: true },
    relaxation: { text: "Relaxation", value: true },
    todayHappyScale: { text: "Today Happy Scale", value: true },
    todayHappyMoment: { text: "Today Happy Moment", value: true },
    todayQuestion: { text: "Today Question", value: true },
  });

  // Animations
  const [settingsAnimation, setSettingsAnimation] = useState(false);
  const [plannerAnimation, setPlannerAnimation] = useState(false);

  // Refs
  const settingsRef = useRef<HTMLDivElement>(null);
  const plannerRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);
  const settingsBtnRef = useRef<HTMLDivElement>(null);
  const plannerBtnRef = useRef<HTMLDivElement>(null);
  const resendText = useRef<HTMLSpanElement>(null);

  const user = null; // Will be connected to Redux later
  const chatOpen = false; // Will be connected to Redux later
  const learnerPopup = { visible: false, text: '', title: '' }; // Will be connected to Redux later

  // Toggle functions
  const toggleSettings = () => {
    if (settingsVisible) {
      setSettingsAnimation(false);
      setTimeout(() => setSettingsVisible(false), 200);
      return;
    }
    // Close other modals
    setChatVisible(false);
    setRelaxSoundsVisible(false);
    setSettingsAnimation(true);
    setSettingsVisible(true);
  };

  const toggleChat = () => {
    if (chatVisible) {
      setChatVisible(false);
      return;
    }
    // Close other modals
    setRelaxSoundsVisible(false);
    if (settingsVisible) {
      setSettingsAnimation(false);
      setTimeout(() => setSettingsVisible(false), 200);
    }
    setChatVisible(true);
  };

  const toggleRelaxSounds = () => {
    if (relaxSoundsVisible) {
      setRelaxSoundsVisible(false);
      return;
    }
    // Close other modals
    setChatVisible(false);
    if (settingsVisible) {
      setSettingsAnimation(false);
      setTimeout(() => setSettingsVisible(false), 200);
    }
    setRelaxSoundsVisible(true);
  };

  const togglePlanner = () => {
    if (plannerVisible) {
      setPlannerAnimation(false);
      setTimeout(() => setPlannerVisible(false), 200);
      return;
    }
    setPlannerAnimation(true);
    setPlannerVisible(true);
  };

  const toggleDisplayTime = (choice: boolean) => {
    setDisplayTime(choice);
    localStorage.setItem("showTime", JSON.stringify(choice));
  };

  const toggleDisplayWeather = (choice: boolean) => {
    setDisplayWeather(choice);
    localStorage.setItem("showWeather", JSON.stringify(choice));
  };

  const toggleDisplayQuestion = (choice: boolean) => {
    setDisplayQuestion(choice);
    localStorage.setItem("showQuestion", JSON.stringify(choice));
  };

  const toggleDisplayCalories = (choice: boolean) => {
    setDisplayCalories(choice);
    localStorage.setItem("showCalories", JSON.stringify(choice));
  };

  const toggleTwentyFourHours = (choice: boolean) => {
    setTwentyFourHours(choice);
    localStorage.setItem("twentyFourHours", JSON.stringify(choice));
  };

  const toggleGamification = (choice: boolean) => {
    setGamification(choice);
    localStorage.setItem("gamification", JSON.stringify(choice));
  };

  const toggleAutoPushToTomorrow = (choice: boolean) => {
    setAutoPushToTomorrow(choice);
    localStorage.setItem("autoPushToTomorrow", JSON.stringify(choice));
  };

  const displayQuoteOrBible = (whatToDisplay: string) => {
    setQuoteOrBible(whatToDisplay);
    localStorage.setItem("showQuoteOrBible", whatToDisplay);
  };

  const answerForDailyQuestion = (value: string) => {
    if (!value || value === "undefined") return;
    setAnswerToDailyQuestion(value);
  };

  // Close handlers
  const closeIfOutside = (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    
    if (
      target.classList.contains("deleteIcon") ||
      target.classList.contains("addIcon") ||
      target.classList.contains("previousBtn") ||
      target.id === "popupItem" ||
      target.id === "doNotClose" ||
      target.id === "pattern"
    ) {
      return;
    }

    const gamificationContainer = document.querySelector("#gamification");
    if (gamificationContainer && gamificationContainer.contains(target)) return;

    if (plannerBtnRef.current && settingsBtnRef.current) {
      if (
        plannerBtnRef.current.contains(target) ||
        settingsBtnRef.current.contains(target)
      ) {
        return;
      }

      if (
        (plannerRef.current && plannerRef.current.contains(target)) ||
        (settingsRef.current && settingsRef.current.contains(target)) ||
        (chatRef.current && chatRef.current.contains(target))
      ) {
        return;
      }

      if (settingsVisible) toggleSettings();
      if (plannerVisible) togglePlanner();
    }
  };

  const handleResendAnimation = () => {
    setResendAnimating(true);
    if (!resendText.current) return;

    resendText.current.classList.add("opacity-0");

    window.setTimeout(() => {
      if (resendText.current) {
        resendText.current.innerHTML = "Sent!";
        resendText.current.classList.remove("opacity-0");
      }

      window.setTimeout(() => {
        if (resendText.current) {
          resendText.current.classList.add("opacity-0");

          window.setTimeout(() => {
            if (resendText.current) {
              resendText.current.innerHTML = "Resend";
              resendText.current.classList.remove("opacity-0");
              setResendAnimating(false);
            }
          }, 300);
        }
      }, 2500);
    }, 300);
  };

  const handleResend = (e: React.MouseEvent) => {
    e.preventDefault();
    handleResendAnimation();
  };

  // Effects
  useEffect(() => {
    let timer: number;
    const whenMouseMoves = () => {
      setFaded(false);
      clearTimeout(timer);
      timer = window.setTimeout(() => setFaded(true), 10000);
    };

    whenMouseMoves();
    window.addEventListener("mousemove", whenMouseMoves);
    window.addEventListener("keydown", whenMouseMoves);

    return () => {
      window.removeEventListener("mousemove", whenMouseMoves);
      window.removeEventListener("keydown", whenMouseMoves);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    window.addEventListener("click", closeIfOutside as any);
    return () => {
      window.removeEventListener("click", closeIfOutside as any);
    };
  }, [settingsVisible, plannerVisible, chatOpen]);

  useEffect(() => {
    const hide = () => {
      window.setTimeout(() => setProgressBarVisible(false), 400);
    };

    if (!progressBarVisible) return;
    const timer = window.setTimeout(() => {
      setHide(true);
      hide();
    }, 5500);

    return () => clearTimeout(timer);
  }, [progressBarVisible]);

  useEffect(() => {
    const plannerToggleStorage = localStorage.getItem("plannerToggles");
    if (plannerToggleStorage) {
      setPlannerToggles(JSON.parse(plannerToggleStorage));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("plannerToggles", JSON.stringify(plannerToggles));
  }, [plannerToggles]);

  return (
    <div 
      className="w-full h-screen max-h-screen max-w-screen fixed flex bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: 'url(https://www.bing.com/th?id=OHR.NuukGreenland_ZH-CN2414771686_1920x1080.jpg)'
      }}
    >
      {/* Gamification */}
      {gamification && (
        <Gamification
          togglePlanner={togglePlanner}
          plannerVisible={plannerVisible}
          plannerToggles={plannerToggles}
        />
      )}

      {/* Settings */}
      <Settings
        buttonFaded={faded}
        user={user}
        setUser={setUser}
        quoteOrBible={quoteOrBible}
        displayQuoteOrBible={displayQuoteOrBible}
        toggleDisplayQuestion={toggleDisplayQuestion}
        toggleGamification={toggleGamification}
        toggleDisplayCalories={toggleDisplayCalories}
        toggleDisplayWeather={toggleDisplayWeather}
        toggleDisplayTime={toggleDisplayTime}
        toggleTwentyFourHours={toggleTwentyFourHours}
        toggleAutoPushToTomorrow={toggleAutoPushToTomorrow}
        displayWeather={displayWeather}
        displayTime={displayTime}
        displayQuestion={displayQuestion}
        displayCalories={displayCalories}
        twentyFourHours={twentyFourHours}
        isLoggedIn={isLoggedIn}
        wantToSignUp={wantToSignUp}
        plannerToggles={plannerToggles}
        setPlannerToggles={setPlannerToggles}
        toggleSettings={toggleSettings}
        settingsRef={settingsRef}
        settingsBtnRef={settingsBtnRef}
        animation={settingsAnimation}
        visible={settingsVisible}
        plannerCover={plannerCover}
        togglePlannerCover={togglePlannerCover}
        gamification={gamification}
        autoPushToTomorrow={autoPushToTomorrow}
      />

      {/* Relax Sounds */}
      <RelaxSounds 
        buttonFaded={faded} 
        isOpen={relaxSoundsVisible}
        onToggle={toggleRelaxSounds}
      />

      {/* Chat */}
      <Chat 
        chatRef={chatRef} 
        buttonFaded={faded}
        isOpen={chatVisible}
        onToggle={toggleChat}
      />

      {/* Mid Section - Main Content */}
      <div className="w-[1267px] h-screen min-h-screen flex flex-col justify-around items-center">
        {displayQuestion && (
          <DailyQuestion
            today={today}
            todayParsed={todayParsed}
            tomorrowDate={tomorrowDate}
            tomorrowDateParsed={tomorrowDateParsed}
            dailyQuestion={dailyQuestion}
            answerForDailyQuestion={answerForDailyQuestion}
            answerToDailyQuestion={answerToDailyQuestion}
            setDailyQuestion={setDailyQuestion}
          />
        )}
        {quoteOrBible && (
          <QuoteOrBible quoteOrBible={quoteOrBible} user={user} today={today} />
        )}
      </div>

      {/* Plan & Weather Container */}
      <div className="z-[11]">
        <WeatherTime
          displayTime={displayTime}
          displayWeather={displayWeather}
          twentyFourHours={twentyFourHours}
        />
        <Plan
          dailyQuestion={dailyQuestion}
          answerForDailyQuestion={answerForDailyQuestion}
          answerToDailyQuestion={answerToDailyQuestion}
          user={user}
          yyyy={yyyy}
          mm={mm}
          dd={dd}
          today={today}
          displayQuestion={displayQuestion}
          displayCalories={displayCalories}
          plannerToggles={plannerToggles}
          visible={plannerVisible}
          plannerRef={plannerRef}
          plannerBtnRef={plannerBtnRef}
          animation={plannerAnimation}
          togglePlan={togglePlanner}
          twentyFourHours={twentyFourHours}
          plannerCover={plannerCover}
          getImage={getImage}
          getDailyQuestion={fetchQuestion}
        />
      </div>

      {/* Email Verification Banner - Placeholder */}
      {false && (
        <div className="fixed top-2.5 bg-white text-black text-sm flex z-[9999] px-10 py-3 left-1/2 -translate-x-1/2 rounded-full gap-7 items-center min-w-[245px] min-h-[62px] w-[863px] animate-slide-in">
          <img
            className="w-10 h-10"
            alt="notification bell"
            src="/bell.gif"
          />
          <span className="min-h-[18px] text-left font-['Quicksand'] font-medium">
            Sent an email verification link 💌! Give your spam folder some
            side-eye, just in case. 😄
          </span>
          <button
            onClick={handleResend}
            className="bg-gradient-to-r from-[#469ee7] to-[#d855f9] px-2.5 py-2 rounded-full text-white font-['Quicksand'] font-bold text-[13px] tracking-[3px] uppercase w-[114px]"
            disabled={resendAnimating}
          >
            <span
              ref={resendText}
              className="transition-opacity duration-300 opacity-100"
            >
              Resend
            </span>
          </button>
        </div>
      )}

      {/* Progress Bar / Loading Screen */}
      {progressBarVisible && (
        <div
          className={`fixed top-0 left-0 w-full h-full bg-white/75 backdrop-blur-md z-[999999] flex flex-col text-black gap-2.5 justify-center items-center ${
            hide ? "opacity-0 transition-opacity duration-300" : ""
          }`}
        >
          <Lottie
            animationData={spacemanAnimation}
            style={{ width: 100, height: "auto", marginBottom: 20 }}
          />
          <span className="font-['Canela'] text-[32px] tracking-normal">
            Getting your goodness ready!
          </span>
          {/* Progress bar lottie will be added later */}
        </div>
      )}

      {/* Popups */}
      <LearnPopup
        text={learnerPopup?.text}
        visible={learnerPopup.visible}
        title={learnerPopup?.title}
      />
      <LabelPopup />
      {/* Features popup will be shown based on user state */}
      {false && <FeaturesPopup />}
    </div>
  );
};

export default MainSection;