import React, { useState, useEffect } from "react";
import ContentEditable from "react-contenteditable";
import { Tooltip } from "@mui/material";
import smallPinkTick from "../../../../assets/images/smallPinkTick.svg";

const Moon = ({ fill, style }: { fill: string; style?: React.CSSProperties }) => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" style={style}>
    <path
      d="M7.5 0C3.36 0 0 3.36 0 7.5C0 11.64 3.36 15 7.5 15C11.64 15 15 11.64 15 7.5C15 3.36 11.64 0 7.5 0Z"
      fill={fill}
    />
  </svg>
);

interface DarkTopUIProps {
  styles?: Record<string, string>;
  selectedTheme: any;
  planData: any;
  updatePlanField: (field: string, value: unknown) => void;
  plannerToggles: any;
}

function BadSleep({ color }: { color: string }) {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" data-type="badSleep">
      <path d="M14.643 28.6431C18.2872 28.6431 21.7133 27.224 24.2901 24.6472C26.8669 22.0703 28.286 18.6443 28.286 15.0001C28.286 11.3559 26.8669 7.92981 24.2901 5.35299C21.7133 2.77618 18.2872 1.35706 14.643 1.35706C10.9988 1.35706 7.57275 2.77618 4.99593 5.35299C2.41912 7.92981 1 11.3559 1 15.0001C1 18.6443 2.41912 22.0703 4.99593 24.6472C7.57275 27.224 10.9988 28.6431 14.643 28.6431ZM14.643 29.6431C6.55586 29.6431 0 23.0872 0 15.0001C0 6.91292 6.55586 0.357056 14.643 0.357056C22.7302 0.357056 29.286 6.91292 29.286 15.0001C29.286 23.0872 22.7302 29.6431 14.643 29.6431Z" fill={color || "black"} />
      <path d="M11.501 22.5641H19.358" stroke={color || "black"} strokeLinecap="round" />
      <path d="M22.8878 10.4181H20.6968" stroke={color || "black"} strokeLinecap="round" />
      <path d="M7.479 10.431H9.67" stroke={color || "black"} strokeLinecap="round" />
    </svg>
  );
}

function NormalSleep({ color }: { color: string }) {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" data-type="normalSleep">
      <path d="M15.0004 28.643C18.6446 28.643 22.0707 27.2238 24.6475 24.647C27.2243 22.0702 28.6434 18.6441 28.6434 14.9999C28.6434 11.3557 27.2243 7.92967 24.6475 5.35286C22.0707 2.77604 18.6446 1.35693 15.0004 1.35693C11.3562 1.35693 7.93016 2.77604 5.35335 5.35286C2.77654 7.92967 1.35742 11.3557 1.35742 14.9999C1.35742 18.6441 2.77654 22.0702 5.35335 24.647C7.93017 27.2238 11.3562 28.643 15.0004 28.643ZM15.0004 29.643C6.91328 29.643 0.357422 23.0871 0.357422 14.9999C0.357422 6.91278 6.91328 0.356934 15.0004 0.356934C23.0876 0.356934 29.6434 6.91278 29.6434 14.9999C29.6434 23.0871 23.0876 29.643 15.0004 29.643Z" fill={color || "black"} />
      <path d="M5.05469 15.3569C5.06202 16.6557 5.32511 17.9402 5.82893 19.1373C6.33274 20.3343 7.06743 21.4204 7.99101 22.3335C8.9146 23.2466 10.009 23.9688 11.2117 24.4589C12.4145 24.949 13.702 25.1974 15.0007 25.1899C16.2994 25.1974 17.5869 24.949 18.7896 24.4589C19.9924 23.9688 21.0868 23.2466 22.0104 22.3335C22.9339 21.4204 23.6686 20.3343 24.1724 19.1373C24.6763 17.9402 24.9394 16.6557 24.9467 15.3569" stroke={color || "black"} strokeLinecap="round" />
      <path d="M11.0605 9.21691C10.8481 8.88764 10.5547 8.61855 10.2082 8.43554C9.86182 8.25252 9.47413 8.16173 9.08247 8.17191C8.69104 8.16229 8.3037 8.25333 7.95754 8.4363C7.61138 8.61928 7.31799 8.88806 7.10547 9.21691" fill={color || "black"} strokeLinecap="round" />
      <path d="M19.0996 9.21689C19.3118 8.88776 19.6052 8.61877 19.9514 8.43576C20.2976 8.25275 20.6851 8.16188 21.0766 8.17189C21.4682 8.1621 21.8558 8.25305 22.2021 8.43603C22.5485 8.61901 22.842 8.88789 23.0546 9.21689" fill={color || "black"} strokeLinecap="round" />
    </svg>
  );
}

function GreatSleep({ color }: { color: string }) {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" data-type="greatSleep">
      <path d="M14.9999 28.6431C18.6441 28.6431 22.0702 27.224 24.647 24.6471C27.2238 22.0703 28.643 18.6443 28.643 15.0001C28.643 11.3559 27.2238 7.9298 24.647 5.35299C22.0702 2.77617 18.6441 1.35706 14.9999 1.35706C11.3557 1.35706 7.92967 2.77617 5.35286 5.35299C2.77605 7.9298 1.35693 11.3559 1.35693 15.0001C1.35693 18.6443 2.77605 22.0703 5.35286 24.6471C7.92968 27.224 11.3557 28.6431 14.9999 28.6431ZM14.9999 29.6431C6.91279 29.6431 0.356934 23.0872 0.356934 15.0001C0.356934 6.91291 6.91279 0.357056 14.9999 0.357056C23.0871 0.357056 29.643 6.91291 29.643 15.0001C29.643 23.0872 23.0871 29.6431 14.9999 29.6431Z" fill={color || "black"} />
      <path d="M5.05518 15.3571C5.06251 16.6558 5.3256 17.9404 5.82941 19.1374C6.33323 20.3345 7.06791 21.4205 7.9915 22.3336C8.91509 23.2467 10.0095 23.969 11.2122 24.4591C12.415 24.9492 13.7024 25.1976 15.0012 25.1901C16.2999 25.1976 17.5874 24.9492 18.7901 24.4591C19.9929 23.969 21.0873 23.2467 22.0108 22.3336C22.9344 21.4205 23.6691 20.3345 24.1729 19.1374C24.6768 17.9404 24.9398 16.6558 24.9472 15.3571" fill={color || "black"} />
      <path d="M5.31689 15.3561H24.7639" stroke={color || "black"} strokeLinecap="round" />
      <path d="M11.06 9.21704C10.8477 8.88776 10.5542 8.61868 10.2077 8.43566C9.86133 8.25264 9.47364 8.16186 9.08198 8.17204C8.69055 8.16242 8.30321 8.25345 7.95705 8.43643C7.61089 8.6194 7.3175 8.88818 7.10498 9.21704" stroke={color || "black"} strokeLinecap="round" />
      <path d="M19.1001 9.21701C19.3123 8.88789 19.6057 8.61889 19.9519 8.43588C20.2981 8.25287 20.6856 8.162 21.0771 8.17201C21.4687 8.16222 21.8562 8.25317 22.2026 8.43615C22.5489 8.61913 22.8425 8.88801 23.0551 9.21701" stroke={color || "black"} strokeLinecap="round" />
      <path d="M15 25C17.2091 25 19 24.3284 19 23.5C19 22.6716 17.2091 22 15 22C12.7909 22 11 22.6716 11 23.5C11 24.3284 12.7909 25 15 25Z" fill="white" />
    </svg>
  );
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
        <div 
          className="p-[1px] w-[603px] rounded-[11px] ml-[51px] gradient-border-focus mt-[44px] max-md:w-[98%] max-md:ml-[1%]"
        >
          <div
            className="z-[9] border border-[#a0b59d] p-[15px_20px_10px_24px] w-full min-h-[91px] rounded-[10px] animate-scale-up-center focus-within:border-transparent"
            style={{
              background: selectedTheme.mainThreeToDoBg,
            }}
          >
            <div className="relative flex items-center gap-[13px] w-fit section-name">
              <span className="tracking-[1px]" style={{ color: selectedTheme.text }}>TODAY I'M GRATEFUL FOR</span>
              <Tooltip
                title={
                  <div style={{ padding: "8px 12px" }}>
                    <div style={{ fontWeight: 600, marginBottom: "4px" }}>TODAY I'M GRATEFUL FOR</div>
                    <div style={{ fontSize: "12px" }}>List the things you are grateful for today. Practicing gratitude can improve your mood and overall well-being.</div>
                  </div>
                }
                open={gratefulInfoOpen}
                onClose={() => setGratefulInfoOpen(false)}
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
                  className={`question-icon-btn max-md:hidden ${gratefulInfoOpen ? 'close' : ''}`}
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
          {!whiteMoon && <Moon fill="white" style={{ opacity: 0 }} />}
          {whiteMoon && <Moon fill="black" style={{ opacity: 0 }} />}

          {sleep && (
            <div
              className={`w-[323px] flex justify-start pl-[20px] relative items-center gap-[13px] section-name animate-scale-up-center max-md:pl-0 max-md:w-full max-md:justify-around`}
            >
              <span className="tracking-[1px]" style={{ color: selectedTheme.text, display: "flex", alignItems: "center" }}>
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
                    <div style={{ fontSize: "12px" }}>Track your sleep duration to maintain healthy sleep patterns and improve your daily performance.</div>
                  </div>
                }
                open={hoursOfSleepInfoOpen}
                onClose={() => setHoursOfSleepInfoOpen(false)}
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
                  className={`question-icon-btn max-md:hidden ${hoursOfSleepInfoOpen ? 'close' : ''}`}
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
              <Tooltip 
                title={
                  <div style={{ padding: "8px 12px" }}>
                    <div style={{ fontWeight: 600, marginBottom: "4px" }}>SLEEP MOOD</div>
                    <div style={{ fontSize: "12px" }}>Rate your sleep quality! Choose from 'normal,' 'happy,' or 'great' to describe how you feel after waking up.</div>
                  </div>
                }
                open={sleepMoodInfoOpen}
                onClose={() => setSleepMoodInfoOpen(false)}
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
                  className={`question-icon-btn max-md:hidden ${sleepMoodInfoOpen ? 'close' : ''}`}
                  id="doNotClose" 
                  onClick={(e) => {
                    e.preventDefault();
                    setSleepMoodInfoOpen(!sleepMoodInfoOpen);
                  }}
                />
              </Tooltip>
              <span className="tracking-[1px] mr-5" style={{ color: selectedTheme.text, display: "flex", alignItems: "center" }}>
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
                  <BadSleep color={sleepMoodValue === "0" ? "#FF90D0" : selectedTheme.svgColor} />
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
                  <NormalSleep color={sleepMoodValue === "1" ? "#FF90D0" : selectedTheme.svgColor} />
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
                  <GreatSleep color={sleepMoodValue === "2" ? "#FF90D0" : selectedTheme.svgColor} />
                </label>
              </Tooltip>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
