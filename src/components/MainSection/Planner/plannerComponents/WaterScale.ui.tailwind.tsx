import React, { useState, type RefObject } from "react";
import { Tooltip } from "@mui/material";
import smallBlueTick from "../../../../assets/images/smallBlueTick.svg";

interface WaterScaleUIProps {
  styles?: Record<string, string>;
  selectedTheme: any;
  planData: {
    waterLevel?: number | string;
    [key: string]: unknown;
  };
  updatePlanField: (field: string, value: unknown) => void;
  wiggleWiggle: RefObject<SVGSVGElement | null>;
  customClass?: string;
}

export default function WaterScaleUI({
  selectedTheme,
  planData,
  updatePlanField,
  wiggleWiggle,
  customClass,
}: WaterScaleUIProps) {
  const waterLevel = String(planData.waterLevel || "0");
  const [waterInfoOpen, setWaterInfoOpen] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  const handleWaterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newLevel = e.target.value;
    updatePlanField("waterLevel", newLevel);

    if (newLevel === "8") {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 600);
    }
  };

  const waterLevels = ["1", "2", "3", "4", "5", "6", "7", "8"];

  return (
    <div
      className={`section-name relative flex items-center gap-x-[13px] mt-[45px] mb-[36px] ml-[51px] px-5 gap-[15px] h-[83px] max-h-[83px] border border-[#e2e2e2] rounded-[15px] w-[603px] box-border bg-[#fcfaff] max-md:!w-[98%] max-md:!max-w-full max-md:!ml-auto max-md:!mr-auto max-md:!gap-[10px] ${customClass || ""}`}
      style={{
        background: selectedTheme.waterBg,
        borderColor: selectedTheme.waterScaleBorder,
      }}
      id="waterScale"
    >
      <span
        className="tracking-[1px] font-medium relative"
        style={{ color: selectedTheme.text, display: "flex", alignItems: "center" }}
      >
        WATER
      </span>

      <Tooltip
        title={
          <div style={{ padding: "8px 12px" }}>
            <div style={{ fontWeight: 600, marginBottom: "4px" }}>WATER</div>
            <div style={{ fontSize: "12px" }}>
              Stay hydrated throughout the day! Click on the buttons to keep track of the glasses of
              water you drink.
            </div>
          </div>
        }
        open={waterInfoOpen}
        onClose={() => setWaterInfoOpen(false)}
        placement="top"
        arrow
        PopperProps={{
          sx: {
            "& .MuiTooltip-tooltip": {
              backgroundColor: "#000",
              color: "#fff",
              fontSize: "11px",
              maxWidth: "250px",
              borderRadius: "4px",
              padding: 0,
            },
            "& .MuiTooltip-arrow": {
              color: "#000",
            },
          },
        }}
      >
        <button
          className={`question-icon-btn max-md:hidden ${waterInfoOpen ? "active-icon" : ""}`}
          id="doNotClose"
          onClick={(e) => {
            e.preventDefault();
            setWaterInfoOpen(!waterInfoOpen);
          }}
        />
      </Tooltip>

      {/* Water Level Buttons */}
      <div className="flex flex-row items-center flex-1 justify-between max-md:w-full max-md:max-w-full max-md:pr-5">
        {waterLevels.map((level, index) => (
          <React.Fragment key={level}>
            <input
              type="radio"
              name="water"
              id={`water${level}`}
              value={level}
              checked={waterLevel === level}
              onChange={handleWaterChange}
              className="!absolute !opacity-0 !w-0 !h-0 !pointer-events-none !invisible !m-0 !p-0"
            />
            <div className="flex flex-col items-center relative max-md:min-w-[24px]">
              <img
                style={{ visibility: waterLevel === level ? "visible" : "hidden" }}
                src={smallBlueTick}
                alt="small blue tick"
                className="absolute w-[14px] h-[14px] -top-[7px] left-[5px] invisible z-10"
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
                className="text-xs font-medium flex justify-center items-center w-8 h-8 shadow-none border-2 border-[#c6e0ff] bg-[#fcfaff] rounded-full cursor-pointer transition-all duration-200 ease relative z-[1] hover:shadow-[0px_3px_3px_#93b0ff] hover:text-white hover:bg-[#93b0ff]"
              >
                {level}
              </label>
            </div>
            {index < waterLevels.length - 1 && (
              <hr
                className="border-none h-[2px] flex-1 bg-gradient-to-r from-[#93b0ff] to-[#c6e0ff] -mx-[5px] max-md:hidden"
                style={{ background: selectedTheme.waterHrBg }}
              />
            )}
          </React.Fragment>
        ))}

        <hr
          className="border-none h-[2px] flex-1 bg-gradient-to-r from-[#93b0ff] to-[#c6e0ff] -mx-[5px] max-md:hidden"
          style={{ background: selectedTheme.waterHrBg }}
        />

        <div className="w-9 h-9 flex justify-center items-center rounded-full bg-white border border-[#c6e0ff] flex-shrink-0">
          <svg
            className={isShaking ? "animate-shake origin-bottom" : ""}
            width="14"
            height="21"
            viewBox="0 0 14 21"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            ref={wiggleWiggle}
          >
            <path d="M2.5 19.5L1 2H13L11 19.5H2.5Z" fill="url(#paint0_linear_601_30)" />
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
