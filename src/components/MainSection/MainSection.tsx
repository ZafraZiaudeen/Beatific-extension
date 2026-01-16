import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import Lottie from "lottie-react";

import Settings from "./Settings/Settings";
import LottieErrorBoundary from "../ErrorBoundary/LottieErrorBoundary";
import DailyQuestion from "./DailyQuestion/DailyQuestion";
import Plan from "./Planner/Plan.ui.tailwind"; 
import WeatherTime from "./WeatherTime/WeatherTime";
import QuoteOrBible from "./QuoteOrBible/QuoteOrBible";
import RelaxSounds from "./RelaxSounds/RelaxSounds";
import Chat from "./Chat/Chat";
import LearnPopup from "../customComponents/LearnPopup";
import LabelPopup from "../customComponents/LabelPopup";
import FeaturesPopup from "../customComponents/FeaturesPopup";
import Gamification from "./Gamification/Gamification";

import spacemanAnimation from "@/assets/spaceman.json";
import type { User, DailyQuestionResponse } from "@/api/types";
import type { RootState } from "@/api/store";
import { 
  updateFeaturesPopup, 
  setFaded,
  toggleSettingsVisible,
  closeSettings,
  togglePlannerVisible,
  closePlanner,
  toggleChatVisible,
  toggleRelaxSoundsVisible,
  closeAllPanels,
} from "@/slices/uiSlice";

interface MainSectionProps {
  setUser?: (user: User | null) => void;
  isLoggedIn?: boolean;
  wantToSignUp?: boolean;
  today?: string;
  todayParsed?: string;
  tomorrowDate?: string;
  tomorrowDateParsed?: string;
  yyyy?: number;
  mm?: string;
  dd?: number;
  dailyQuestion?: DailyQuestionResponse;
  setDailyQuestion?: (question: DailyQuestionResponse | null) => void;
  getImage?: () => void;
  fetchQuestion?: () => void;
}

const MainSection: React.FC<MainSectionProps> = ({
  setUser,
  isLoggedIn,
  wantToSignUp,
  today,
}) => {
  const dispatch = useDispatch();
  
  const learnerPopup = useSelector((state: RootState) => state.ui.learnerPopup);
  const featuresPopupState = useSelector((state: RootState) => state.ui.featuresPopup);
  const plannerVisible = useSelector((state: RootState) => state.ui.planner.visible);
  const settingsVisible = useSelector((state: RootState) => state.ui.settings.visible);
  const chatVisible = useSelector((state: RootState) => state.ui.chatVisible);
  const relaxSoundsVisible = useSelector((state: RootState) => state.ui.relaxSounds.visible);
  
  const displayQuestion = useSelector((state: RootState) => state.settings.displayQuestion);
  const quoteOrBible = useSelector((state: RootState) => state.settings.quoteOrBible);
  const gamification = useSelector((state: RootState) => state.settings.gamification);
  
  const safeSpacemanAnimation = useMemo(
    () => JSON.parse(JSON.stringify(spacemanAnimation)),
    []
  );

  const [progressBarVisible, setProgressBarVisible] = useState(false);
  const [hide, setHide] = useState(false);

  const settingsRef = useRef<HTMLDivElement>(null);
  const plannerRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);
  const relaxSoundsRef = useRef<HTMLDivElement>(null);
  const settingsBtnRef = useRef<HTMLDivElement>(null);
  const plannerBtnRef = useRef<HTMLButtonElement>(null);
  const resendText = useRef<HTMLSpanElement>(null);

  const user = useSelector((state: RootState) => state.auth.user);

  const [remoteUser, setRemoteUser] = useState<User | null>(null);
  const [resendAnimating, setResendAnimating] = useState(false);

  const toggleSettings = useCallback(() => {
    if (settingsVisible) {
      dispatch(closeSettings());
      return;
    }
    dispatch(toggleSettingsVisible());
  }, [settingsVisible, dispatch]);

  const toggleChat = useCallback(() => {
    dispatch(toggleChatVisible());
    if (!chatVisible && settingsVisible) {
      setTimeout(() => dispatch(closeSettings()), 200);
    }
  }, [chatVisible, settingsVisible, dispatch]);

  const toggleRelaxSounds = useCallback(() => {
    dispatch(toggleRelaxSoundsVisible());
    if (!relaxSoundsVisible && settingsVisible) {
      setTimeout(() => dispatch(closeSettings()), 200);
    }
  }, [relaxSoundsVisible, settingsVisible, dispatch]);

  const togglePlanner = useCallback(() => {
    if (plannerVisible) {
      dispatch(closePlanner());
      return;
    }
    dispatch(togglePlannerVisible());
  }, [plannerVisible, dispatch]);

  const closeIfOutside = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;

    // Don't close if clicking on specific interactive elements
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

    // Don't close if clicking inside gamification
    const gamificationContainer = document.querySelector("#gamification");
    if (gamificationContainer && gamificationContainer.contains(target)) return;

    // Don't close if clicking on toggle buttons
    if (
      (plannerBtnRef.current && plannerBtnRef.current.contains(target)) ||
      (settingsBtnRef.current && settingsBtnRef.current.contains(target))
    ) {
      return;
    }

    // Don't close if clicking inside any panel
    if (
      (plannerRef.current && plannerRef.current.contains(target)) ||
      (settingsRef.current && settingsRef.current.contains(target)) ||
      (chatRef.current && chatRef.current.contains(target)) ||
      (relaxSoundsRef.current && relaxSoundsRef.current.contains(target))
    ) {
      return;
    }

    // Close all panels when clicking outside
    dispatch(closeAllPanels());
  }, [dispatch]);

  useEffect(() => {
    let timer: number;
    const whenMouseMoves = () => {
      dispatch(setFaded(false));
      clearTimeout(timer);
      timer = window.setTimeout(() => dispatch(setFaded(true)), 10000);
    };

    whenMouseMoves();
    window.addEventListener("mousemove", whenMouseMoves);
    window.addEventListener("keydown", whenMouseMoves);

    return () => {
      window.removeEventListener("mousemove", whenMouseMoves);
      window.removeEventListener("keydown", whenMouseMoves);
      clearTimeout(timer);
    };
  }, [dispatch]);

  useEffect(() => {
    const handleClick = (e: Event) => closeIfOutside(e as MouseEvent);
    window.addEventListener("click", handleClick);
    return () => {
      window.removeEventListener("click", handleClick);
    };
  }, [closeIfOutside]);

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

  const handleIsFirstTime = useCallback(() => {
    const userRaw = localStorage.getItem("user");
    if (!userRaw) return;
    
    try {
      const parsedUser = JSON.parse(userRaw);
      const firstTime = parsedUser?.miscs?.firstTime;
      if (firstTime === undefined) return;
      dispatch(updateFeaturesPopup({ step: firstTime ? 1 : 0 }));
    } catch (e) {
      console.error("Error parsing user data:", e);
    }
  }, [dispatch]);

  useEffect(() => {
    handleIsFirstTime();
  }, [handleIsFirstTime]);

  useEffect(() => {
    const fetchRemoteUser = () => {
      const userRaw = localStorage.getItem("user");
      if (!userRaw) return;
      
      try {
        const parsedUser = JSON.parse(userRaw);
        if (parsedUser) {
          setRemoteUser(parsedUser);
        }
      } catch (e) {
        console.error("Error parsing user data:", e);
      }
    };

    fetchRemoteUser();
  }, []);

  const handleResendAnimation = useCallback(() => {
    setResendAnimating(true);
    if (!resendText.current) return;
    
    resendText.current.classList.add("opacity-0");
    setTimeout(() => {
      if (resendText.current) {
        resendText.current.innerHTML = "Sent!";
        resendText.current.classList.remove("opacity-0");
      }

      setTimeout(() => {
        if (resendText.current) {
          resendText.current.classList.add("opacity-0");

          setTimeout(() => {
            if (resendText.current) {
              resendText.current.innerHTML = "Resend";
              resendText.current.classList.remove("opacity-0");
            }
            setResendAnimating(false);
          }, 300);
        }
      }, 2500);
    }, 300);
  }, []);

  const handleResend = useCallback(async (e: React.MouseEvent) => {
    e.preventDefault();
    handleResendAnimation();
  }, [handleResendAnimation]);

  return (
    <div
      className="w-full h-screen max-h-screen max-w-screen fixed flex bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: 'url(https://www.bing.com/th?id=OHR.NuukGreenland_ZH-CN2414771686_1920x1080.jpg)'
      }}
    >
      {gamification && (
        <Gamification />
      )}

      <Settings
        setUser={setUser}
        isLoggedIn={isLoggedIn}
        wantToSignUp={wantToSignUp}
        toggleSettings={toggleSettings}
        settingsRef={settingsRef}
        settingsBtnRef={settingsBtnRef}
      />

      <RelaxSounds
        onToggle={toggleRelaxSounds}
        relaxSoundsRef={relaxSoundsRef}
      />

      <Chat
        chatRef={chatRef}
        onToggle={toggleChat}
      />

      <div className="w-[1267px] h-screen min-h-screen flex flex-col justify-around items-center">
        {displayQuestion && <DailyQuestion />}
        {quoteOrBible && (
          <QuoteOrBible quoteOrBible={quoteOrBible} user={user} today={today} />
        )}
      </div>

      <div className="z-[11]">
        <WeatherTime />

      
        <Plan
          togglePlan={togglePlanner}
          plannerRef={plannerRef}
        />
      </div>

      {remoteUser && remoteUser.emailVerified === false && (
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

      {progressBarVisible && (
        <div
          className={`fixed top-0 left-0 w-full h-full bg-white/75 backdrop-blur-md z-[999999] flex flex-col text-black gap-2.5 justify-center items-center ${hide ? "opacity-0 transition-opacity duration-300" : ""
            }`}
        >
          <LottieErrorBoundary>
            <Lottie
              animationData={safeSpacemanAnimation}
              style={{ width: 100, height: "auto", marginBottom: 20 }}
            />
          </LottieErrorBoundary>
          <span className="font-['Canela'] text-[32px] tracking-normal">
            Getting your goodness ready!
          </span>
        </div>
      )}

      <LearnPopup
        text={learnerPopup?.text ?? undefined}
        visible={learnerPopup.visible}
        title={learnerPopup?.title ?? undefined}
        top={learnerPopup?.top}
        left={learnerPopup?.left}
        right={learnerPopup?.right}
        bottom={learnerPopup?.bottom}
        bottomArrowHead={learnerPopup?.bottomArrowHead}
      />
      <LabelPopup />
      
      {featuresPopupState.step !== 0 && <FeaturesPopup />}
    </div>
  );
};

export default MainSection;