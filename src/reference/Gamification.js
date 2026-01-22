import React, { useEffect, useState, useCallback, useRef, Profiler } from "react";
import styles from "./gamification.module.scss";
import { CircularProgressbarWithChildren, buildStyles } from "react-circular-progressbar";
import getPoints from "../../functions/getPoints";
import { useSelector, useDispatch } from "react-redux";
import { setFarmOpen } from "../../actions/common";
import "react-circular-progressbar/dist/styles.css";
import { ReactComponent as DefaultClose } from "../../images/defaultClose.svg";

import { ReactComponent as Rake } from "../../images/levels/rake.svg";
import { ReactComponent as Seed } from "../../images/levels/seed.svg";
import { ReactComponent as Cloud } from "../../images/levels/cloud.svg";
import { ReactComponent as Watering } from "../../images/levels/water.svg";
import { ReactComponent as Sun } from "../../images/levels/sun.svg";
import { ReactComponent as Fruits } from "../../images/levels/fruits.svg";

import seedPng from "../../images/levels/seed.png";
import rakePng from "../../images/levels/rake.png";
import cloudPng from "../../images/levels/fertilizer.png";
import waterPng from "../../images/levels/water.png";
import sunPng from "../../images/levels/sun.png";
import fruitsPng from "../../images/levels/fruits.png";

import seedVid from "../../images/levels/seed.mp4";
import rakeVid from "../../images/levels/rake.mp4";
import cloudVid from "../../images/levels/fertilizer.mp4";
import waterVid from "../../images/levels/water.mp4";
import sunVid from "../../images/levels/sun.mp4";
import fruitsVid from "../../images/levels/fruits.mp4";

import levelDone from "../../images/levels/levelDone.svg";
import tail from "../../images/tail.svg";

import treeOverlay from "../../images/treeOverlay.png";
import treeLevel1 from "../../images/tree/level1.png";
import treeLevel2 from "../../images/tree/level2.png";
import treeLevel3 from "../../images/tree/level3.png";
import treeLevel4 from "../../images/tree/level4.png";
import treeLevel5 from "../../images/tree/level5.png";

export default function Gamification({ togglePlanner, plannerVisible, plannerToggles }) {
  const total = 30;
  const difference = 16.6;
  const [points, setPoints] = useState(0);
  const [progress, setProgress] = useState(0);
  const [treeImage, setTreeImage] = useState(treeLevel1);
  const [fruitsCount, setFruitsCount] = useState(0);
  const [hover, setHover] = useState(false);
  const [bottomText, setBottomText] = useState("");
  const [lineWidth, setLineWidth] = useState("0");
  const [currentLevel, setCurrentLevel] = useState(1);
  const [isHovering, setIsHovering] = useState(false);
  const todayPlan = useSelector((state) => state.plan);
  const common = useSelector((state) => state.common);
  const open = common.farmOpen;
  const isWebsite = window.location.href.includes("https://");
  const dispatch = useDispatch();

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const dailyLevels = [
    {
      level: 1,
      points: 0,
      name: "Seed",
      icon: Seed,
      image: seedPng,
      video: seedVid,
      webVideoUrl: "https://beatific-relaxing-sounds.s3.amazonaws.com/levelAnimations/seed.mp4",
      text: "You've planted the seed! 🌱 Keep growing! Next up: nurturing tools!",
      lineWidth: 10,
    },
    {
      level: 2,
      points: 16.6,
      name: "Tools",
      icon: Rake,
      image: rakePng,
      video: rakeVid,
      webVideoUrl: "https://beatific-relaxing-sounds.s3.amazonaws.com/levelAnimations/rake.mp4",
      text: "You've got the tools! Time to nurture. Organic Fertilizer's coming next! 🌿",
      lineWidth: 25,
    },
    {
      level: 3,
      points: 33.2,
      name: "Fertilizer",
      icon: Cloud,
      image: cloudPng,
      video: cloudVid,
      webVideoUrl:
        "https://beatific-relaxing-sounds.s3.amazonaws.com/levelAnimations/fertilizer.mp4",
      text: "Fertilizer applied! 🌿 Growth is happening! Watering is up next! 💧",
      lineWidth: 45,
    },
    {
      level: 4,
      points: 49.8,
      name: "Water",
      icon: Watering,
      image: waterPng,
      video: waterVid,
      webVideoUrl: "https://beatific-relaxing-sounds.s3.amazonaws.com/levelAnimations/water.mp4",
      text: "Watering your progress! 💧 Keep it up! Sunlight coming soon! ☀️",
      lineWidth: 55,
    },
    {
      level: 5,
      points: 66.4,
      name: "Sunlight",
      icon: Sun,
      image: sunPng,
      video: sunVid,
      webVideoUrl: "https://beatific-relaxing-sounds.s3.amazonaws.com/levelAnimations/sun.mp4",
      text: "Sunlight shining!  ☀️ Your tree is thriving. Fruits are coming next! 🍎",
      lineWidth: 74,
    },
    {
      level: 6,
      points: 83,
      name: "Fruits",
      icon: Fruits,
      image: fruitsPng,
      video: fruitsVid,
      webVideoUrl: "https://beatific-relaxing-sounds.s3.amazonaws.com/levelAnimations/fruits.mp4",
      text: "Your tree has fruits! 🍎 Enjoy the rewards. Keep growing for more! 🍇🍊",
      lineWidth: 90,
    },
  ];

  const handleMouseOver = () => {
    setHover(true);
  };

  const handleMouseOut = () => {
    setHover(false);
  };

  const setOpen = (value) => {
    dispatch(setFarmOpen(value));
  };

  useEffect(() => {
    setFruitsCount(0);
    if (progress < 25) setTreeImage(treeLevel1);
    if (progress >= 25 && progress < 33) setTreeImage(treeLevel2);
    if (progress >= 33 && progress < 66) setTreeImage(treeLevel3);
    if (progress >= 66 && progress < 75) setTreeImage(treeLevel4);
    if (progress >= 75) setTreeImage(treeLevel5);
    if (progress >= 85) {
      const fruits = 4 - Math.floor((100 - progress) / 6);
      if (fruits > 4) return setFruitsCount(4);
      setFruitsCount(fruits);
    }
  }, [progress]);

  useEffect(() => {
    if (progress === 0) {
      setBottomText("Time to plant the seed and start growing! 🌱");
      setCurrentLevel(1);
      return setLineWidth("0");
    }
    if (progress >= 100) {
      return setLineWidth("100");
    }
    if (progress >= 85) {
      setBottomText("Your tree has fruits! 🍎 Enjoy the rewards. Keep growing for more! 🍇🍊");
      setCurrentLevel(6);
      return setLineWidth("90");
    }

    const currentLevel = dailyLevels.find((level) => progress < level.points + difference);
    if (!currentLevel) return;
    setCurrentLevel(currentLevel.level);
    setLineWidth(currentLevel.lineWidth);
    setBottomText(currentLevel.text);
  }, [dailyLevels, progress]);

  console.log(todayPlan);

  useEffect(() => {
    const handleGetPoints = () => {
      const today = new Date().toISOString().split("T")[0];
      const planDate = today === todayPlan.updateDate?.split("T")[0];
      const isToday = planDate ? todayPlan.updateDate : today;
      if (!isToday) return;
      const pointsToday = getPoints(todayPlan);
      setPoints(pointsToday);
      setProgress((pointsToday / total) * 100);
    };

    handleGetPoints();

    window.addEventListener("togglesSaved", function () {
      handleGetPoints();
    });

    return () => {
      window.removeEventListener("togglesSaved", function () {
        handleGetPoints();
      });
    };
  }, [todayPlan]);

  // useEffect(() => {
  //   //today with moment - format (YYYY-M-DD)
  //   const timer = setInterval(() => {
  //     const date = moment().format('YYYY-MMM-D');
  //     const storageResult = localStorage.getItem(`plan-${date}-${user._id}`);
  //     if (!storageResult) return;
  //     const storage = JSON.parse(storageResult);
  //     setTodayPlan(storage);
  //   }, 500)
  //   return () => clearInterval(timer);
  // }, [user]);

  const handleClick = useCallback(() => {
    console.log("HANDLE CLICK ==> ", open);
    if (open) return;
    const isMobileDevice = window.innerWidth < 768;
    if (isMobileDevice) return;
    setOpen(true);
  }, [plannerVisible, open]);

  const handleIconMouseOver = (e) => {
    setIsHovering(true);
  };

  const hanldeMouseLeave = (e) => {
    setIsHovering(false);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div
      className={open ? `${styles.container} ${styles.open}` : styles.container}
      onMouseOver={handleMouseOver}
      onMouseOut={handleMouseOut}
      onClick={handleClick}
      id="gamification"
    >
      <div className={styles.todayLevelWrapper}>
        {open && (
          <div className={styles.closeBtnContainer}>
            <button className={styles.closeBtn} onClick={handleClose}>
              <DefaultClose className={styles.closeIcon} />
            </button>
          </div>
        )}
        <div className={styles.todayLevel}>
          <span className={styles.currentLevel}>
            {points < 10 && points > 0 ? "0" + points : points > total ? total : points}
          </span>
          <span className={styles.separator}>/</span>
          <span className={styles.total}>{total}</span>
        </div>
        <div className={styles.levelIconsWrapper}>
          <div className={styles.hLine} style={points >= 30 ? { marginTop: 4 } : null} />
          <div className={styles.line}>
            <div className={styles.progressLine} style={{ width: `${lineWidth}%` }}></div>
          </div>
          <div className={styles.levelIconContainer}>
            {dailyLevels.map((level, index) => {
              const completed = progress >= level.points + difference;
              const current = progress >= level.points && progress < level.points + difference;
              const currentProgress = ((progress - level.points) * 100) / difference;
              const belowPoints = progress < level.points;
              const lastItem = level.level === 6;

              const Icon = level.icon;

              const onLevelMouseOver = (e) => {
                handleIconMouseOver(e, level);
              };

              const isCurrentLevel =
                progress >= level.points && progress < level.points + difference;

              return (
                <div
                  className={styles.iconWrapper}
                  onClick={handleClick}
                  key={level.level}
                  onMouseOver={onLevelMouseOver}
                  onMouseLeave={hanldeMouseLeave}
                  id="doNotClose"
                >
                  <span className={styles.index}>{index + 1}</span>
                  <div
                    className={
                      !completed && !belowPoints
                        ? `${styles.progressbarContainer} ${styles.visible}`
                        : styles.progressbarContainer
                    }
                  >
                    <CircularProgressbarWithChildren
                      value={completed ? 100 : current ? currentProgress : 0}
                      text={""}
                      strokeWidth={10}
                      pathColor="#ff0000"
                      styles={buildStyles({
                        strokeLinecap: "butt",
                        pathTransitionDuration: 0.5,
                        pathColor: `#000`,
                        trailColor: "rgba(179, 179, 179, 0.48)",
                        backgroundColor: "#3e98c7",
                        pointerEvents: "none",
                        position: "relative",
                        rotation: 0.74,
                      })}
                    >
                      {/* <Icon className={styles.icon} /> */}
                      {(!isCurrentLevel || !open) && (
                        <img
                          src={level.image}
                          alt={level.name}
                          className={styles.icon}
                          id="doNotClose"
                        />
                      )}

                      {isCurrentLevel && (
                        <video autoPlay loop muted className={styles.videoIcon}>
                          <source
                            src={isWebsite ? level.webVideoUrl : level.video}
                            type="video/mp4"
                          />
                        </video>
                      )}
                      {completed && (
                        <img src={levelDone} alt="levelDone" className={styles.levelDone} />
                      )}
                    </CircularProgressbarWithChildren>
                  </div>
                  <div
                    className={
                      isCurrentLevel
                        ? `${styles.levelName} ${styles.activeLevelName}`
                        : styles.levelName
                    }
                  >
                    <img className={styles.tail} src={tail} alt="" />
                    {level.name}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div
          className={
            progress >= 100 ? `${styles.treeContainer} ${styles.visibleTree}` : styles.treeContainer
          }
        >
          <img src={treeImage} alt="" className={styles.tree} />
          <img src={treeOverlay} alt="" className={styles.treeOverlay} />
          {fruitsCount > 0 && (
            <div className={styles.fruitsContainer}>
              {[...Array(fruitsCount)].map((_, i) => (
                <img src={fruitsPng} className={styles.fruits} key={i} alt="" />
              ))}
            </div>
          )}
        </div>
      </div>
      <button className={styles.button} onClick={handleClick} id="doNotClose">
        <span className={styles.boldText} id="doNotClose">
          {currentLevel}. {dailyLevels[currentLevel - 1].name}:{" "}
        </span>{" "}
        {bottomText}
      </button>
    </div>
  );
}
