import React, { useState, useEffect } from "react";
import ContentEditable from "react-contenteditable";
import { Tooltip } from "@mui/material";
import smallPinkTick from "../../../../assets/images/smallPinkTick.svg";
import MoonIcon from "@/assets/images/moonIcon.svg?react";
import BadSleepIcon from "@/assets/images/badSleepIcon.svg?react";
import NormalSleepIcon from "@/assets/images/normalSleepIcon.svg?react";
import GreatSleepIcon from "@/assets/images/greatSleepIcon.svg?react";

interface DarkTopUIProps {
  styles?: Record<string, string>;
  selectedTheme: any;
  planData: any;
  updatePlanField: (field: string, value: unknown) => void;
  plannerToggles: any;
}

export default function DarkTopUI({
  selectedTheme,
  planData,
  updatePlanField,
  plannerToggles,
}: DarkTopUIProps) {
  const sleepHours = planData.sleep?.hours || "";
  const sleepMoodValue = planData.sleep?.mood || "";
  const [whiteMoon, setWhiteMoon] = useState(selectedTheme.name === "black");
  const [sleepMoodInfoOpen, setSleepMoodInfoOpen] = useState(false);
  const [hoursOfSleepInfoOpen, setHoursOfSleepInfoOpen] = useState(false);
  const [gratefulInfoOpen, setGratefulInfoOpen] = useState(false);

  const sleep = plannerToggles?.sleep?.value;
  const sleepMood = plannerToggles?.sleepMood?.value;
  const excitedAbout = plannerToggles?.excitedAbout?.value;

  const handleSleepHoursChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    if (parseInt(value) > 24) value = "24";
    updatePlanField("sleep", { ...planData.sleep, hours: value });
  };

  const handleSleepMoodChange = (value: string) => {
    updatePlanField("sleep", { ...planData.sleep, mood: value });
  };

  const handleExcitedAboutChange = (e: { target: { value: string } }) => {
    updatePlanField("excitedAbout", e.target.value);
  };

  useEffect(() => {
    setWhiteMoon(selectedTheme.name === "black");
  }, [selectedTheme]);

  return (
    <div
      className="bg-[#fbfbfb] pb-[45px] flex flex-col justify-center items-start border-b mb-[45px]"
      style={{
        background: selectedTheme.darkBg,
        borderBottomColor: selectedTheme.name === "black" ? "#f1f1f157" : "#F1ECFD",
      }}
    >
      {excitedAbout && (
        <div className="p-[1px] w-[603px] rounded-[11px] ml-[51px] gradient-border-focus mt-[44px] max-md:w-[98%] max-md:ml-[1%]">
          <div
            className="z-[9] border border-[#a0b59d] p-[15px_20px_10px_24px] w-full min-h-[91px] rounded-[10px] animate-scale-up-center focus-within:border-transparent"
            style={{
              background: selectedTheme.mainThreeToDoBg,
            }}
          >
            <div className="relative flex items-center gap-[13px] w-fit section-name">
              <span className="tracking-[1px]" style={{ color: selectedTheme.text }}>
                TODAY I'M GRATEFUL FOR
              </span>
              <Tooltip
                title={
                  <div style={{ padding: "8px 12px" }}>
                    <div style={{ fontWeight: 600, marginBottom: "4px" }}>
                      TODAY I'M GRATEFUL FOR
                    </div>
                    <div style={{ fontSize: "12px" }}>
                      List the things you are grateful for today. Practicing gratitude can improve
                      your mood and overall well-being.
                    </div>
                  </div>
                }
                open={gratefulInfoOpen}
                onClose={() => setGratefulInfoOpen(false)}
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
                  className={`question-icon-btn max-md:hidden ${gratefulInfoOpen ? "close" : ""}`}
                  id="doNotClose"
                  onClick={(e) => {
                    e.preventDefault();
                    setGratefulInfoOpen(!gratefulInfoOpen);
                  }}
                />
              </Tooltip>
            </div>
            <ContentEditable
              html={(planData.excitedAbout || "").replaceAll("\n", "<br>")}
              onChange={handleExcitedAboutChange}
              className="border-l-0 border-r-0 border-t-0 outline-none overflow-hidden font-sans w-full h-[22px] text-[#4e1f77] resize-none mt-[7px] p-0 min-h-[22px] inline-block overflow-y-hidden"
              style={{
                backgroundColor: selectedTheme.mainThreeToDoBg,
                borderBottom: selectedTheme.borders,
                color: selectedTheme.inputText,
              }}
            />
          </div>
        </div>
      )}

      {(sleep || sleepMood) && (
        <div className="pt-[47px] w-[603px] ml-[51px] flex items-center justify-between relative max-md:flex-col max-md:gap-y-[30px] max-md:w-full max-md:ml-0">
          {!whiteMoon && (
            <MoonIcon style={{ fill: "white", opacity: 0, width: "15px", height: "15px" }} />
          )}
          {whiteMoon && (
            <MoonIcon style={{ fill: "black", opacity: 0, width: "15px", height: "15px" }} />
          )}

          {sleep && (
            <div
              className={`w-[323px] flex justify-start pl-[20px] relative items-center gap-[13px] section-name animate-scale-up-center max-md:pl-0 max-md:w-full max-md:justify-around`}
            >
              <span
                className="tracking-[1px]"
                style={{ color: selectedTheme.text, display: "flex", alignItems: "center" }}
              >
                HOURS OF SLEEP
              </span>
              <div className="flex items-center justify-between">
                <input
                  type="number"
                  id="hoursOfSleep"
                  name="hoursOfSleep"
                  value={sleepHours}
                  className="text-sm w-[70px] h-5 flex justify-center items-center outline-none border-none border-b-[0.5px] border-b-[#4a4a4a] ml-5 text-center"
                  max={24}
                  style={{
                    backgroundColor: selectedTheme.darkBg,
                    borderBottom: selectedTheme.borders,
                    color: selectedTheme.inputText,
                  }}
                  onChange={handleSleepHoursChange}
                />
              </div>
              <Tooltip
                title={
                  <div style={{ padding: "8px 12px" }}>
                    <div style={{ fontWeight: 600, marginBottom: "4px" }}>HOURS OF SLEEP</div>
                    <div style={{ fontSize: "12px" }}>
                      Track your sleep duration to maintain healthy sleep patterns and improve your
                      daily performance.
                    </div>
                  </div>
                }
                open={hoursOfSleepInfoOpen}
                onClose={() => setHoursOfSleepInfoOpen(false)}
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
                  className={`question-icon-btn max-md:hidden ${hoursOfSleepInfoOpen ? "close" : ""}`}
                  id="doNotClose"
                  onClick={(e) => {
                    e.preventDefault();
                    setHoursOfSleepInfoOpen(!hoursOfSleepInfoOpen);
                  }}
                />
              </Tooltip>
            </div>
          )}

          {sleepMood && (
            <div
              className={`flex items-center w-[265px] justify-between pl-5 relative gap-[13px] section-name animate-scale-up-center max-md:pl-[30px] max-md:w-full max-md:justify-around`}
            >
              <div className="flex items-center">
                <Tooltip
                  title={
                    <div style={{ padding: "8px 12px" }}>
                      <div style={{ fontWeight: 600, marginBottom: "4px" }}>SLEEP MOOD</div>
                      <div style={{ fontSize: "12px" }}>
                        Rate your sleep quality! Choose from 'normal,' 'happy,' or 'great' to
                        describe how you feel after waking up.
                      </div>
                    </div>
                  }
                  open={sleepMoodInfoOpen}
                  onClose={() => setSleepMoodInfoOpen(false)}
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
                    className={`question-icon-btn max-md:hidden ${sleepMoodInfoOpen ? "close" : ""}`}
                    id="doNotClose"
                    onClick={(e) => {
                      e.preventDefault();
                      setSleepMoodInfoOpen(!sleepMoodInfoOpen);
                    }}
                  />
                </Tooltip>
              </div>
              <span
                className="tracking-[1px] mr-5"
                style={{ color: selectedTheme.text, display: "flex", alignItems: "center" }}
              >
                SLEEP MOOD
              </span>

              <input
                type="radio"
                name="sleepMood"
                id="badSleep"
                value="0"
                onChange={() => handleSleepMoodChange("0")}
                checked={sleepMoodValue === "0"}
                className="hidden"
              />
              <Tooltip title="Bad Sleep" arrow placement="top">
                <label
                  htmlFor="badSleep"
                  onClick={() => handleSleepMoodChange("0")}
                  className="relative w-[30px] h-[30px] bg-transparent border-none whitespace-nowrap cursor-pointer"
                >
                  <img
                    className="absolute -top-[10px] left-1/2 -translate-x-1/2 w-[15px] h-[15px]"
                    style={{ visibility: sleepMoodValue === "0" ? "visible" : "hidden" }}
                    src={smallPinkTick}
                    alt="small Pink tick"
                  />
                  <BadSleepIcon
                    style={{ color: sleepMoodValue === "0" ? "#FF90D0" : selectedTheme.svgColor }}
                  />
                </label>
              </Tooltip>

              <input
                type="radio"
                name="sleepMood"
                id="normalSleep"
                value="1"
                onChange={() => handleSleepMoodChange("1")}
                checked={sleepMoodValue === "1"}
                className="hidden"
              />
              <Tooltip title="Normal Sleep" arrow placement="top">
                <label
                  htmlFor="normalSleep"
                  onClick={() => handleSleepMoodChange("1")}
                  className="relative w-[30px] h-[30px] bg-transparent border-none whitespace-nowrap cursor-pointer"
                >
                  <img
                    className="absolute -top-[10px] left-1/2 -translate-x-1/2 w-[15px] h-[15px]"
                    style={{ visibility: sleepMoodValue === "1" ? "visible" : "hidden" }}
                    src={smallPinkTick}
                    alt="small Pink tick"
                  />
                  <NormalSleepIcon
                    style={{ color: sleepMoodValue === "1" ? "#FF90D0" : selectedTheme.svgColor }}
                  />
                </label>
              </Tooltip>

              <input
                type="radio"
                name="sleepMood"
                id="greatSleep"
                value="2"
                onChange={() => handleSleepMoodChange("2")}
                checked={sleepMoodValue === "2"}
                className="hidden"
              />
              <Tooltip title="Great Sleep" arrow placement="top">
                <label
                  htmlFor="greatSleep"
                  onClick={() => handleSleepMoodChange("2")}
                  className="relative w-[30px] h-[30px] bg-transparent border-none whitespace-nowrap cursor-pointer"
                >
                  <img
                    className="absolute -top-[10px] left-1/2 -translate-x-1/2 w-[15px] h-[15px]"
                    style={{ visibility: sleepMoodValue === "2" ? "visible" : "hidden" }}
                    src={smallPinkTick}
                    alt="small Pink tick"
                  />
                  <GreatSleepIcon
                    style={{ color: sleepMoodValue === "2" ? "#FF90D0" : selectedTheme.svgColor }}
                  />
                </label>
              </Tooltip>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
