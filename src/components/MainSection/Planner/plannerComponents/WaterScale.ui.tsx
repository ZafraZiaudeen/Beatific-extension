import React, { useState, useEffect, type RefObject } from "react";
import { Tooltip } from "@mui/material";
import smallBlueTick from "../../../../assets/images/smallBlueTick.svg";
import localStyles from "./WaterScale.module.css";

interface WaterScaleUIProps {
  styles?: Record<string, string>;
  selectedTheme: any;
  planData: {
    waterLevel?: number | string;
    [key: string]: unknown;
  };
  updatePlanField: (field: string, value: unknown) => void;
  wiggling: boolean;
  wiggleWiggle: RefObject<SVGSVGElement | null>;
  customClass?: string;
}

export default function WaterScaleUI({
  styles: externalStyles,
  selectedTheme,
  planData,
  updatePlanField,
  wiggling,
  wiggleWiggle,
  customClass,
}: WaterScaleUIProps) {
  // Merge external styles with local styles, local styles take precedence
  const styles = { ...externalStyles, ...localStyles };
  const waterLevel = String(planData.waterLevel || "0");
  const [waterInfoOpen, setWaterInfoOpen] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  const handleWaterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newLevel = e.target.value;
    updatePlanField("waterLevel", newLevel);
    
    // Trigger shake animation when water reaches level 8
    if (newLevel === "8") {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 600);
    }
  };

  // Order 1-8 from left to right
  const waterLevels = ["1", "2", "3", "4", "5", "6", "7", "8"];

  return (
    <div
      className={`${styles.water} ${customClass || ""} ${styles.sectionName}`}
      style={{
        background: selectedTheme.waterBg,
        borderColor: selectedTheme.waterScaleBorder,
      }}
      id="waterScale"
    >
      {/* Water Label */}
      <span style={{ color: selectedTheme.text, display: "flex", alignItems: "center" }}>
        WATER
      </span>

      {/* Question Icon Tooltip */}
      <Tooltip 
        title={
          <div style={{ padding: "8px 12px" }}>
            <div style={{ fontWeight: 600, marginBottom: "4px" }}>WATER</div>
            <div style={{ fontSize: "12px" }}>Stay hydrated throughout the day! Click on the buttons to keep track of the glasses of water you drink.</div>
          </div>
        }
        open={waterInfoOpen}
        onClose={() => setWaterInfoOpen(false)}
        placement="top"
        arrow
        PopperProps={{
          sx: {
            '& .MuiTooltip-tooltip': {
              backgroundColor: '#000',
              color: '#fff',
              fontSize: '11px',
              maxWidth: '250px',
              borderRadius: '4px',
              padding: 0,
            },
            '& .MuiTooltip-arrow': {
              color: '#000',
            },
          },
        }}
      >
        <button
          className={`${styles.questionIconButton} ${waterInfoOpen ? styles.activeIcon : ''}`}
          id="doNotClose"
          onClick={(e) => {
            e.preventDefault();
            setWaterInfoOpen(!waterInfoOpen);
          }}
        />
      </Tooltip>

      {/* Water Level Buttons */}
      <div className={styles.waterChecks}>
        {waterLevels.map((level, index) => (
          <React.Fragment key={level}>
            <input
              type="radio"
              name="water"
              id={`water${level}`}
              value={level}
              checked={waterLevel === level}
              onChange={handleWaterChange}
              style={{ display: "none" }}
            />
            <div className={styles.labelArea}>
              <img
                style={{ visibility: waterLevel === level ? "visible" : "hidden" }}
                src={smallBlueTick}
                alt="small blue tick"
              />
              <label
                style={{
                  boxShadow: waterLevel === level ? "none" : "",
                  color: parseInt(waterLevel) >= parseInt(level) ? "white" : selectedTheme.text,
                  backgroundColor:
                    parseInt(waterLevel) >= parseInt(level) ? "#93b0ff" : selectedTheme.background,
                  border: selectedTheme.waterDropBorder,
                }}
                htmlFor={`water${level}`}
              >
                {level}
              </label>
            </div>
            {index < waterLevels.length - 1 && (
              <hr className={styles.betweenChecks} style={{ background: selectedTheme.waterHrBg }} />
            )}
          </React.Fragment>
        ))}

        <hr className={styles.betweenChecks} style={{ background: selectedTheme.waterHrBg }} />

        {/* Water Glass Icon - Moved to the end */}
        <div className={styles.waterIconContainer}>
          <svg
            className={isShaking ? styles.wiggling : ""}
            width="14"
            height="21"
            viewBox="0 0 14 21"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            ref={wiggleWiggle}
          >
            <path
              d="M2.5 19.5L1 2H13L11 19.5H2.5Z"
              fill="url(#paint0_linear_601_30)"
            />
            <path
              d="M4.25562 18.4125V11.0785C4.25562 10.3535 4.84862 9.7605 5.57362 9.7605H5.67262C6.39762 9.7605 6.99062 10.3535 6.99062 11.0785V18.4125"
              stroke="#628CFF"
              strokeWidth="0.75"
              strokeMiterlimit="10"
              strokeLinecap="round"
            />
            <path
              d="M6.99084 18.4125V11.0785C6.99084 10.3535 7.58384 9.7605 8.30884 9.7605H8.40784C9.13284 9.7605 9.72584 10.3535 9.72584 11.0785V18.4125"
              stroke="#628CFF"
              strokeWidth="0.75"
              strokeMiterlimit="10"
              strokeLinecap="round"
            />
            <path
              d="M9.72595 18.4125V11.0785C9.72595 10.3535 10.319 9.7605 11.044 9.7605H11.143C11.483 9.7605 11.794 9.8905 12.028 10.1035"
              stroke="#628CFF"
              strokeWidth="0.75"
              strokeMiterlimit="10"
              strokeLinecap="square"
            />
            <path
              d="M2.0459 10.0272C2.2669 9.86019 2.5419 9.76019 2.8389 9.76019H2.9369C3.6619 9.76019 4.2559 10.3532 4.2559 11.0782V18.4122"
              stroke="#628CFF"
              strokeWidth="0.75"
              strokeMiterlimit="10"
              strokeLinecap="square"
            />
            <path d="M2.62912 19.1369L1.00012 1.79291" stroke="#0044FF" strokeMiterlimit="10" />
            <path d="M11.3524 19.1369L13.1784 1.79291" stroke="#0044FF" strokeMiterlimit="10" />
            <path
              d="M1 1.86299V1.84099C1 1.45399 1.317 1.13699 1.704 1.13699H12.474C12.862 1.13699 13.179 1.45399 13.179 1.84099V1.86299"
              stroke="#0044FF"
              strokeMiterlimit="10"
            />
            <path
              d="M10.7698 19.7727H3.21178C2.89178 19.7727 2.62878 19.5107 2.62878 19.1897V19.1857C2.62878 18.8647 2.89178 18.6027 3.21178 18.6027H10.7698C11.0898 18.6027 11.3528 18.8647 11.3528 19.1857V19.1897C11.3528 19.5107 11.0898 19.7727 10.7698 19.7727Z"
              stroke="#0044FF"
              strokeMiterlimit="10"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient
                id="paint0_linear_601_30"
                x1="7"
                y1="2"
                x2="7"
                y2={`${30 - parseInt(waterLevel || "0") * 3}`}
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#0044FF" stopOpacity="0" />
                <stop offset="0.525942" stopColor="#0044FF" stopOpacity="0" />
                <stop offset="0.526042" stopColor="#0044FF" />
                <stop offset="1" stopColor="#0044FF" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
}