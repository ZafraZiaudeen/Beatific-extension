import React, { useEffect, useState, useCallback, useMemo } from "react";
import {
  CircularProgressbarWithChildren,
  buildStyles,
} from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { useAppDispatch, useAppSelector } from "@/api/hooks";
import { fetchGamification } from "@/actions/gamificationAction";
import { initializeFromLocalStorage } from "@/api/slices/gamificationSlice";

import DefaultClose from "@/assets/images/defaultClose.svg?react";
import Rake from "@/assets/images/levels/rake.svg?react";
import Seed from "@/assets/images/levels/seed.svg?react";
import Cloud from "@/assets/images/levels/cloud.svg?react";
import Watering from "@/assets/images/levels/water.svg?react";
import Sun from "@/assets/images/levels/sun.svg?react";
import Fruits from "@/assets/images/levels/fruits.svg?react";

import seedPng from "@/assets/images/levels/seed.png";
import rakePng from "@/assets/images/levels/rake.png";
import cloudPng from "@/assets/images/levels/fertilizer.png";
import waterPng from "@/assets/images/levels/water.png";
import sunPng from "@/assets/images/levels/sun.png";
import fruitsPng from "@/assets/images/levels/fruits.png";

import seedVid from "@/assets/images/levels/seed.mp4";
import rakeVid from "@/assets/images/levels/rake.mp4";
import cloudVid from "@/assets/images/levels/fertilizer.mp4";
import waterVid from "@/assets/images/levels/water.mp4";
import sunVid from "@/assets/images/levels/sun.mp4";
import fruitsVid from "@/assets/images/levels/fruits.mp4";

import levelDone from "@/assets/images/levels/levelDone.svg";
import tail from "@/assets/images/tail.svg";
import treeOverlay from "@/assets/images/treeOverlay.png";
import treeLevel1 from "@/assets/images/tree/level1.png";
import treeLevel2 from "@/assets/images/tree/level2.png";
import treeLevel3 from "@/assets/images/tree/level3.png";
import treeLevel4 from "@/assets/images/tree/level4.png";
import treeLevel5 from "@/assets/images/tree/level5.png";

interface PlannerToggleValue {
  text: string;
  value: boolean;
}

interface GamificationProps {
  togglePlanner: () => void;
  plannerVisible: boolean;
  plannerToggles: Record<string, PlannerToggleValue>;
}

interface DailyLevel {
  level: number;
  points: number;
  name: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  image: string;
  video: string;
  text: string;
  lineWidth: string;
}

export default function Gamification(_props: GamificationProps) {
  const dispatch = useAppDispatch();
  const { points, progress } = useAppSelector((state) => state.gamification);
  
  const total = 30;
  const difference = 16.6;
  const [open, setOpen] = useState(false);

  const dailyLevels: DailyLevel[] = useMemo(() => [
    {
      level: 1,
      points: 0,
      name: "Seed",
      icon: Seed,
      image: seedPng,
      video: seedVid,
      text: "You've planted the seed! 🌱 Keep growing! Next up: nurturing tools!",
      lineWidth: "10",
    },
    {
      level: 2,
      points: 16.6,
      name: "Tools",
      icon: Rake,
      image: rakePng,
      video: rakeVid,
      text: "You've got the tools! Time to nurture. Organic Fertilizer's coming next! 🌿",
      lineWidth: "25",
    },
    {
      level: 3,
      points: 33.2,
      name: "Fertilizer",
      icon: Cloud,
      image: cloudPng,
      video: cloudVid,
      text: "Fertilizer applied! 🌿 Growth is happening! Watering is up next! 💧",
      lineWidth: "45",
    },
    {
      level: 4,
      points: 49.8,
      name: "Water",
      icon: Watering,
      image: waterPng,
      video: waterVid,
      text: "Watering your progress! 💧 Keep it up! Sunlight coming soon! ☀️",
      lineWidth: "55",
    },
    {
      level: 5,
      points: 66.4,
      name: "Sunlight",
      icon: Sun,
      image: sunPng,
      video: sunVid,
      text: "Sunlight shining!  ☀️ Your tree is thriving. Fruits are coming next! 🍎",
      lineWidth: "74",
    },
    {
      level: 6,
      points: 83,
      name: "Fruits",
      icon: Fruits,
      image: fruitsPng,
      video: fruitsVid,
      text: "Your tree has fruits! 🍎 Enjoy the rewards. Keep growing for more! 🍇🍊",
      lineWidth: "90",
    },
  ], []);

  const { treeImage, fruitsCount } = useMemo(() => {
    let image = treeLevel1;
    let fruits = 0;

    if (progress < 25) image = treeLevel1;
    else if (progress < 33) image = treeLevel2;
    else if (progress < 66) image = treeLevel3;
    else if (progress < 75) image = treeLevel4;
    else image = treeLevel5;

    if (progress >= 85) {
      const calculatedFruits = 4 - Math.floor((100 - progress) / 6);
      fruits = calculatedFruits > 4 ? 4 : calculatedFruits;
    }

    return { treeImage: image, fruitsCount: fruits };
  }, [progress]);

  const { bottomText, lineWidth, currentLevel } = useMemo(() => {
    if (progress === 0) {
      return {
        bottomText: "Time to plant the seed and start growing! 🌱",
        lineWidth: "0",
        currentLevel: 1,
      };
    }
    if (progress >= 100) {
      return {
        bottomText: "Your tree has fruits! 🍎 Enjoy the rewards. Keep growing for more! 🍇🍊",
        lineWidth: "100",
        currentLevel: 6,
      };
    }
    if (progress >= 85) {
      return {
        bottomText: "Your tree has fruits! 🍎 Enjoy the rewards. Keep growing for more! 🍇🍊",
        lineWidth: "90",
        currentLevel: 6,
      };
    }

    const level = dailyLevels.find(
      (lvl) => progress < lvl.points + difference
    );
    if (!level) {
      return { bottomText: "", lineWidth: "0", currentLevel: 1 };
    }
    return {
      bottomText: level.text,
      lineWidth: level.lineWidth,
      currentLevel: level.level,
    };
  }, [dailyLevels, progress]);

  useEffect(() => {
    // Initialize from local storage first
    dispatch(initializeFromLocalStorage());
    
    // Then try to fetch from server
    dispatch(fetchGamification());

    const handleGetPoints = () => {
      // Reinitialize when toggles are saved
      dispatch(initializeFromLocalStorage());
    };

    window.addEventListener("togglesSaved", handleGetPoints);

    return () => {
      window.removeEventListener("togglesSaved", handleGetPoints);
    };
  }, [dispatch]);

  const handleClick = useCallback(() => {
    if (open) return;
    const isMobileDevice = window.innerWidth < 768;
    if (isMobileDevice) return;
    setOpen(true);
  }, [open]);


  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div
      className={`
        fixed top-4 left-[15px] z-10 flex justify-start items-center
        transition-all duration-300 ease-in-out cursor-pointer
        ${
          open
            ? "opacity-100 bg-[#f8f8f8] w-auto h-auto rounded-[18px] px-8 py-7 flex-col"
            : "pl-5 rounded-none bg-transparent w-60 opacity-100 gap-2.5"
        }
      `}
      onClick={handleClick}
      id="gamification"
    >
      <div className="flex justify-start items-center gap-0.5 h-auto">
        {open && (
          <div className="flex justify-center items-center absolute top-3 right-3 bg-white rounded-full transition-all duration-300 ease-in-out group">
            <button
              className="w-6 h-6 transition-all duration-300 ease-in-out rounded-full group-hover:bg-black"
              onClick={handleClose}
            >
              <DefaultClose className="w-6 h-6 text-black transition-all duration-300 ease-in-out group-hover:text-white" />
            </button>
          </div>
        )}

        <div
          className={`
          flex items-end min-w-[60px] gap-1.5 w-auto mr-2
          ${open ? "mt-[26px] text-black w-[94px]" : "text-white"}
        `}
        >
          <span
            className={`tracking-[2px] font-canela font-light transition-all duration-300 ease-in-out ${
              open ? "text-[26px]" : "text-2xl"
            }`}
          >
            {points < 10 && points > 0
              ? "0" + points
              : points > total
              ? total
              : points}
          </span>
          <span className="text-xs mb-1 font-canela font-light tracking-[2px]">
            /
          </span>
          <span
            className={`mb-0.5 font-canela font-light tracking-[2px] transition-all duration-300 ease-in-out ${
              open ? "text-sm" : ""
            }`}
          >
            {total}
          </span>
        </div>

        <div className="w-full flex relative items-center ml-3">
          <div
            className={`
            w-px h-10 bg-black
            ${
              open
                ? "bg-[#707070] absolute top-[44px] z-[999] left-0 m-0 h-10"
                : ""
            }
          `}
          />

          <div
            className={`
            ${
              open
                ? "w-full h-[6px] bg-[#dbdbdb] absolute top-[62px] left-0 opacity-100 overflow-hidden animate-lineAnimation animation-delay-300"
                : "w-0 h-px opacity-0"
            }
          `}
          >
            <div
              className="h-full bg-black transition-all duration-500"
              style={{ width: `${lineWidth}%` }}
            />
          </div>

          <div className="w-full flex relative justify-start items-center ml-4">
            {dailyLevels.map((level, index) => {
              const completed = progress >= level.points + difference;
              const current =
                progress >= level.points &&
                progress < level.points + difference;
              const currentProgress =
                ((progress - level.points) * 100) / difference;
              const belowPoints = progress < level.points;

              const isCurrentLevel =
                progress >= level.points &&
                progress < level.points + difference;

              return (
                <div
                  className={`
                    relative group
                    ${
                      open
                        ? "flex flex-col items-center justify-center gap-[18px]"
                        : ""
                    }
                  `}
                  onClick={handleClick}
                  key={level.level}
                  id="doNotClose"
                >
                  <span
                    className={`
                    text-[#5f5f5f] font-canela text-base text-center w-full ml-1
                    ${open ? "block" : "hidden"}
                  `}
                  >
                    {index + 1}
                  </span>
                  <div
                    className={`
                    transition-all duration-300 ease-in-out
                    ${
                      !completed && !belowPoints
                        ? "scale-100 w-16 h-16 bg-white rounded-full border border-white"
                        : "w-0 h-0 scale-0"
                    }
                    ${
                      open
                        ? "mx-1.5 scale-100 !w-16 !h-16 !bg-white flex justify-center items-center rounded-full !border-0"
                        : ""
                    }
                  `}
                  >
                    <div className="w-full h-full">
                      <CircularProgressbarWithChildren
                        value={completed ? 100 : current ? currentProgress : 0}
                        text={""}
                        strokeWidth={10}
                        styles={buildStyles({
                          strokeLinecap: "butt",
                          pathTransitionDuration: 0.5,
                          pathColor: `#000`,
                          trailColor: "rgba(179, 179, 179, 0.48)",
                          backgroundColor: "#3e98c7",
                          rotation: 0.74,
                        })}
                      >
                      {(!isCurrentLevel || !open) && (
                        <img
                          src={level.image}
                          alt={level.name}
                          className={open ? "w-6 h-6 text-black" : "w-8 h-8"}
                          id="doNotClose"
                        />
                      )}

                      {isCurrentLevel && open && (
                        <video
                          autoPlay
                          loop
                          muted
                          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex w-7 h-7 text-black scale-150 rounded-full"
                        >
                          <source src={level.video} type="video/mp4" />
                        </video>
                      )}

                        {completed && (
                          <img
                            src={levelDone}
                            alt="levelDone"
                            className="w-5 h-5 border-[0.3px] border-white rounded-full p-px absolute -top-[9px] left-1/2 -translate-x-1/2 bg-black"
                          />
                        )}
                      </CircularProgressbarWithChildren>
                    </div>
                  </div>

                  <div
                    className={`
                    absolute text-base font-quicksand text-white text-center ml-1
                    opacity-0 tracking-normal bg-black px-2 py-1.5 rounded-md min-w-16 w-auto h-auto -bottom-[58px]
                    left-1/2 -translate-x-1/2 z-[9999] pointer-events-none
                    transition-opacity duration-300
                    ${
                      isCurrentLevel && open
                        ? "!opacity-100"
                        : "group-hover:opacity-100"
                    }
                  `}
                  >
                    <img
                      className="absolute -top-3 left-1/2 -translate-x-1/2"
                      src={tail}
                      alt=""
                    />
                    {level.name}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div
          className={`
          min-w-[92px] h-[92px] bg-white rounded-full relative transition-all duration-300 ease-in-out
          ${progress >= 100 ? "opacity-100" : "opacity-0"}
          ${open ? "!opacity-100 relative top-3.5 -left-0.5" : ""}
        `}
        >
          <img
            src={treeImage}
            alt=""
            className={`
            w-full h-full max-w-[92px] border-[3px] border-white rounded-full
            ${open ? "border min-w-20 border-[#0a0a0ab8]" : ""}
          `}
          />
          <img
            src={treeOverlay}
            alt=""
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          />
          {fruitsCount > 0 && (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex justify-center items-center gap-1 z-[999] w-full h-full">
              {[...Array(fruitsCount)].map((_, i) => {
                const positions = [
                  "absolute top-[27px] left-[26px]",
                  "absolute top-[34px] right-[18px]",
                  "absolute bottom-[19px] left-[15px]",
                  "absolute bottom-[22px] right-[15px]",
                ];
                return (
                  <img
                    src={fruitsPng}
                    className={`w-4 h-auto z-[999] ${positions[i]}`}
                    key={i}
                    alt=""
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>

      <button
        className={`
        transition-all duration-300 ease-in-out w-full border border-[#e0e0e0] text-black
        text-xs py-2.5 px-5 pl-5 bg-white text-left rounded-lg mt-20 absolute
        font-quicksand font-medium
        ${open ? "relative opacity-100 animate-delay text-black" : "opacity-0"}
      `}
        onClick={handleClick}
        id="doNotClose"
      >
        <span className="font-bold" id="doNotClose">
          {currentLevel}. {dailyLevels[currentLevel - 1].name}:{" "}
        </span>
        {bottomText}
      </button>
    </div>
  );
}