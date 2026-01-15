import React, { useState, useEffect, useRef } from "react";
import ToggleSwitch from "./ToggleSwitch";
import { coverColors, monthNames } from "@/constants";
import { springs } from "@/constants/springs";
import { useAppDispatch, useAppSelector } from "@/api/hooks";
import { setFieldValue, resetForm } from "@/api/slices/formSlice";
import { logoutUser } from "@/actions/authAction";
import { updateUserProfile, updateUserPassword } from "@/actions/settingsAction";
import { validatePassword,validateSettingEmail } from "@/utils/formValidation";
import SettingsInputField from "@/components/InputField/SettingsInputField";
import SettingsPasswordField from "@/components/InputField/SettingsPasswordField";

import screw from "@/assets/images/screw.svg";
import settingsInactive from "@/assets/images/toggleInactive.svg";
import settingsActive from "@/assets/images/togglesActive.svg";
import smile from "@/assets/images/smile.png";
import coloredSmile from "@/assets/images/coloredSmile.svg";
import downArrow from "@/assets/images/downArrow.svg";
import defaultCloseIcon from "@/assets/images/defaultClose.svg";
import checkMark from "@/assets/images/checkMark.svg";

interface SettingsProps {
  buttonFaded: boolean;
  user: any;
  setUser?: (user: any) => void;
  quoteOrBible: string;
  displayQuoteOrBible: (value: string) => void;
  toggleDisplayQuestion: (value: boolean) => void;
  toggleGamification: (value: boolean) => void;
  toggleDisplayCalories: (value: boolean) => void;
  toggleDisplayWeather: (value: boolean) => void;
  toggleDisplayTime: (value: boolean) => void;
  toggleTwentyFourHours: (value: boolean) => void;
  toggleAutoPushToTomorrow: (value: boolean) => void;
  displayWeather: boolean;
  displayTime: boolean;
  displayQuestion: boolean;
  displayCalories: boolean;
  twentyFourHours: boolean;
  isLoggedIn?: boolean;
  wantToSignUp?: boolean;
  plannerToggles: any;
  setPlannerToggles: (toggles: any) => void;
  toggleSettings: () => void;
  settingsRef: React.RefObject<HTMLDivElement | null>;
  settingsBtnRef: React.RefObject<HTMLDivElement | null>;
  animation: boolean;
  visible: boolean;
  plannerCover: boolean;
  togglePlannerCover: (value: boolean) => void;
  gamification: boolean;
  autoPushToTomorrow: boolean;
  plannerVisible?: boolean;
}

const Settings: React.FC<SettingsProps> = ({
  buttonFaded,
  user,
  quoteOrBible,
  displayQuoteOrBible,
  toggleDisplayQuestion,
  toggleGamification,
  toggleDisplayWeather,
  toggleDisplayTime,
  toggleTwentyFourHours,
  toggleAutoPushToTomorrow,
  displayWeather,
  displayTime,
  displayQuestion,
  twentyFourHours,
  plannerToggles,
  setPlannerToggles,
  toggleSettings,
  settingsRef,
  settingsBtnRef,
  animation,
  visible,
  plannerCover,
  togglePlannerCover,
  gamification,
  autoPushToTomorrow,
  plannerVisible,
}) => {
  const dispatch = useAppDispatch();
  const { loading: authLoading } = useAppSelector((state) => state.auth);

  // Get form values from Redux
  const name = useAppSelector((state) => state.form.forms.settings?.name);
  const nameValue = typeof name === 'string' ? name : '';
  const newPassword = useAppSelector((state) => state.form.forms.settings?.newPassword);
  const newPasswordValue = typeof newPassword === 'string' ? newPassword : '';
  const currentPassword = useAppSelector((state) => state.form.forms.settings?.currentPassword);
  const currentPasswordValue = typeof currentPassword === 'string' ? currentPassword : '';

  const [tab, setTab] = useState<"settings" | "profile">("settings");
  const [dob, setDob] = useState<{ day: string; month: string; year: string }>({
    day: "",
    month: "",
    year: "",
  });
  const [plannerSettingsOpen, setPlannerSettingsOpen] = useState(false);
  const [coverSettingsOpen, setCoverSettingsOpen] = useState(false);
  const [coverColor, setCoverColor] = useState<string>(coverColors[0]);
  const [springIndex, setSpringIndex] = useState<number>(0);
  const [faded, setFaded] = useState(false);
  const [saving, setSaving] = useState(false);

  const mainSettingsContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setFaded(true);
    setTimeout(() => {
      setFaded(false);
    }, 350);
  }, [tab]);

  useEffect(() => {
    if (!mainSettingsContainer.current) return;
    if (tab === "settings") {
      mainSettingsContainer.current.style.transform = "translateX(0)";
    } else if (tab === "profile") {
      mainSettingsContainer.current.style.transform = "translateX(-361px)";
    }
  }, [tab]);

  useEffect(() => {
    setTab("settings");
  }, [visible]);

  useEffect(() => {
    // Initialize Redux form with dummy test data
    dispatch(setFieldValue({ form: 'settings', name: 'name', value: 'test' }));
    dispatch(setFieldValue({ form: 'settings', name: 'email', value: 'test@gmail.com' }));

    // If user data is available, use it instead
    if (user) {
      if (user.email) {
        dispatch(setFieldValue({ form: 'settings', name: 'email', value: user.email }));
      }
      if (user.name) {
        dispatch(setFieldValue({ form: 'settings', name: 'name', value: user.name }));
      }
    }
  }, [user, dispatch]);

  const handleVerseToggle = () => {
    displayQuoteOrBible("bible");
    if (quoteOrBible === "bible") {
      displayQuoteOrBible("");
      localStorage.removeItem("showQuoteOrBible");
      return;
    }
    localStorage.setItem("showQuoteOrBible", "bible");
  };

  const handleQuoteToggle = () => {
    displayQuoteOrBible("quote");
    if (quoteOrBible === "quote") {
      displayQuoteOrBible("");
      localStorage.removeItem("showQuoteOrBible");
      return;
    }
    localStorage.setItem("showQuoteOrBible", "quote");
  };

  const handleSave = async () => {
    setSaving(true);

    try {
      // Validate and update password if new password is provided
      if (newPasswordValue) {
        // Only require current password if new password is entered
        if (!currentPasswordValue) {
          alert("Current password is required to set a new password");
          setSaving(false);
          return;
        }

        const passwordError = validatePassword(newPasswordValue);
        if (passwordError) {
          alert(passwordError);
          setSaving(false);
          return;
        }

        const resultAction = await dispatch(
          updateUserPassword({
            currentPassword: currentPasswordValue,
            newPassword: newPasswordValue,
          })
        );

        if (updateUserPassword.rejected.match(resultAction)) {
          alert(resultAction.payload?.message || "Failed to update password");
          setSaving(false);
          return;
        }

        // Clear password fields after successful update
        dispatch(setFieldValue({ form: 'settings', name: 'newPassword', value: '' }));
        dispatch(setFieldValue({ form: 'settings', name: 'currentPassword', value: '' }));
      }

      // Update profile if name or DOB changed
      if (nameValue !== user?.name || dob.day || dob.month || dob.year) {
        const profileData: any = {};

        if (nameValue && nameValue !== user?.name) {
          profileData.name = nameValue;
        }

        if (dob.day && dob.month && dob.year) {
          profileData.dateOfBirth = dob;
        }

        if (Object.keys(profileData).length > 0) {
          const resultAction = await dispatch(updateUserProfile(profileData));

          if (updateUserProfile.rejected.match(resultAction)) {
            alert(resultAction.payload?.message || "Failed to update profile");
            setSaving(false);
            return;
          }
        }
      }

      alert("Settings saved successfully! 🎉");
    } catch (error) {
      console.error("Save error:", error);
      alert("An error occurred while saving settings");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser());
      dispatch(resetForm('settings'));
      // Redirect will be handled by the parent component or router
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const handleColorChange = (color: string) => {
    setCoverColor(color);
    localStorage.setItem("coverColor", color);
  };

  const handleSpringChange = (index: number) => {
    setSpringIndex(index);
    localStorage.setItem("spring", index.toString());
  };

  useEffect(() => {
    const savedColor = localStorage.getItem("coverColor");
    const savedSpring = localStorage.getItem("spring");
    if (savedColor) {
      setCoverColor(savedColor);
    }
    if (savedSpring) {
      setSpringIndex(parseInt(savedSpring));
    }
  }, []);

  return (
    <div className={`z-[12] fixed bottom-[5px] left-[10px] flex flex-col justify-end w-[361px] text-black font-[Varela Round] max-md:left-[13px] max-md:bottom-[40px] ${plannerVisible ? 'max-md:hidden' : ''}`}>
      {visible && (
        <div
          className={`ml-5 w-[361px] h-[484px] rounded-[20px] bg-[#fefafa] ${animation
            ? "animate-[scale-in-bl_0.2s_cubic-bezier(0.25,0.46,0.45,0.94)_both]"
            : "animate-[scale-out-bl_0.2s_cubic-bezier(0.55,0.085,0.68,0.53)_both]"
            }`}
          ref={settingsRef}
        >
          {/* Tab Icons */}
          <div className="w-full flex items-center justify-around border-b border-black/15">
            <button
              onClick={() => setTab("settings")}
              className={`w-[180px] h-[52px] ${tab === "settings"
                ? "shadow-[0px_3px_6px_#FFBFBF] border-[0.5px] border-[#FFBFBF] rounded-tl-[20px] rounded-tr-[12px] rounded-br-[3px] rounded-bl-[3px] bg-[#FFEFEF]"
                : ""
                }`}
            >
              <img
                src={tab === "settings" ? settingsActive : settingsInactive}
                alt="settings"
                className="w-[19px] h-[19px] mx-auto"
              />
            </button>
            <button
              onClick={() => setTab("profile")}
              className={`w-[180px] h-[52px] ${tab === "profile"
                ? "shadow-[0px_3px_6px_#FFBFBF] border-[0.5px] border-[#FFBFBF] rounded-t-[20px] rounded-b-[3px] bg-[#FFEFEF]"
                : ""
                }`}
            >
              <img
                src={tab === "profile" ? coloredSmile : smile}
                alt="profile"
                className="w-[19px] h-[19px] mx-auto"
              />
            </button>
          </div>

          <div className="flex max-w-[361px] overflow-x-hidden overflow-y-hidden">
            <div
              ref={mainSettingsContainer}
              className={`flex w-[361px] h-[428px] transition-transform duration-500 ease-in-out ${faded ? "opacity-100 animate-[fadeInOut_0.6s_ease-in-out]" : ""
                }`}
            >
              <div className="w-[361px] relative">
                <p className="text-[19px] font-normal mt-[13px] ml-8 text-left text-black">
                  Settings
                </p>
                <div className="my-[13px] mb-2 w-full h-px bg-[#eeeded]"></div>

                <div className="flex flex-col h-[310px] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                  <div className="mb-16">
                    <div className="flex flex-col py-[13px] px-[30px]">
                      <div
                        className={`flex justify-between w-full transition-all ${coverSettingsOpen ? "mb-[14px]" : ""
                          }`}
                      >
                        <div className="flex items-center gap-[12.84px] mr-5 w-[200px]">
                          <div className="h-[7px] w-[7px] rounded-full bg-[#e765ff]"></div>
                          <p className="text-sm">Personalize Planner Cover</p>
                        </div>
                        <button
                          className="w-[78px] h-[22px] border-2 border-black rounded-full bg-white"
                          onClick={() => setCoverSettingsOpen(!coverSettingsOpen)}
                        >
                          <img
                            src={downArrow}
                            alt="dropdown"
                            className={`mx-auto transition-transform translate-y-[1px] ${coverSettingsOpen ? "rotate-180" : ""
                              }`}
                          />
                        </button>
                      </div>

                      {coverSettingsOpen && (
                        <div className="ml-[30px] animate-[scale-in-ver-top_0.5s_cubic-bezier(0.23,1,0.32,1)_both]">
                          <div className="flex justify-start border-t border-b border-[#ffe5e5] items-center gap-[15px]">
                            <div className="h-[7px] w-[7px] rounded-full bg-[#e765ff]"></div>
                            <div className="flex justify-between w-full items-center my-3">
                              <span className="text-sm">Cover Off / On</span>
                              <div className="flex">
                                <input
                                  type="checkbox"
                                  id="toggleCover"
                                  className="hidden"
                                  onChange={() => togglePlannerCover(!plannerCover)}
                                  checked={plannerCover}
                                />
                                <label
                                  htmlFor="toggleCover"
                                  className={`relative inline-block w-[78px] h-[28px] rounded-[20px] cursor-pointer transition-all ${plannerCover
                                    ? "bg-[#ffefef] border border-[#ffbfbf]"
                                    : "bg-[#f4f4f4] border border-[#e5e5e5]"
                                    }`}
                                >
                                  <span
                                    className={`absolute w-[18px] h-[18px] rounded-full top-[4px] transition-all ${plannerCover
                                      ? "left-[54px] bg-[#e765ff]"
                                      : "left-[4px] bg-black/15"
                                      }`}
                                  ></span>
                                </label>
                              </div>
                            </div>
                          </div>

                          <div className="flex justify-start border-t border-b border-[#ffe5e5] items-center gap-[15px]">
                            <div className="h-[7px] w-[7px] rounded-full bg-[#e765ff]"></div>
                            <div className="flex justify-between w-full items-center">
                              <div className="flex w-[237px] my-3">
                                <div className="flex justify-between w-full">
                                  {coverColors.map((color, index) => (
                                    <button
                                      key={index}
                                      className="w-[30px] h-[30px] rounded-full relative"
                                      style={{ backgroundColor: color }}
                                      onClick={() => handleColorChange(color)}
                                    >
                                      {coverColor.toLowerCase() === color.toLowerCase() && (
                                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 p-[0px] bg-white rounded-full flex justify-center">
                                          <img
                                            src={checkMark}
                                            alt="selected"
                                            className="w-18 h-4"
                                          />
                                        </div>
                                      )}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="flex justify-start border-t border-b border-[#ffe5e5] items-center gap-[15px]">
                            <div className="h-[7px] w-[7px] rounded-full bg-[#e765ff]"></div>
                            <div className="flex justify-between w-full items-center">
                              <div className="flex w-[237px] my-3">
                                <div className="flex justify-between w-full">
                                  {springs.map((spring, index) => (
                                    <button
                                      key={index}
                                      className="w-[30px] h-[30px] relative flex items-center justify-center"
                                      onClick={() => handleSpringChange(index)}
                                    >
                                      {springIndex === index && (
                                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 p-[0px] bg-white rounded-full flex justify-center z-10">
                                          <img
                                            src={checkMark}
                                            alt="selected"
                                            className="w-18 h-4"
                                          />
                                        </div>
                                      )}
                                      <img
                                        src={spring.preview}
                                        alt={`Spring ${index + 1}`}
                                        className="max-w-full max-h-full object-contain"
                                      />
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <hr className="w-[84%] border-[0.5px] border-black/10 mx-auto" />

                    <div className="flex flex-col py-[13px] px-[30px]">
                      <div
                        className={`flex justify-between w-full transition-all ${plannerSettingsOpen ? "mb-[14px]" : ""
                          }`}
                      >
                        <div className="flex items-center gap-[12.84px] mr-5 w-[200px]">
                          <div className="h-[7px] w-[7px] rounded-full bg-[#ffd93b]"></div>
                          <p className="text-sm">Personalize Your Planner</p>
                        </div>
                        <button
                          className="w-[78px] h-[22px] border-2 border-black rounded-full bg-white"
                          onClick={() => setPlannerSettingsOpen(!plannerSettingsOpen)}
                        >
                          <img
                            src={downArrow}
                            alt="dropdown"
                            className={`mx-auto transition-transform translate-y-[1px] ${plannerSettingsOpen ? "rotate-180" : ""
                              }`}
                          />
                        </button>
                      </div>

                      {plannerSettingsOpen && (
                        <div className="ml-[30px] animate-[scale-in-ver-top_0.5s_cubic-bezier(0.23,1,0.32,1)_both]">
                          {Object.keys(plannerToggles).map((key, index) => {
                            if (key === "dailyTodo") return null;
                            return (
                              <div
                                key={index}
                                className="flex justify-start border-t border-b border-[#ffe5e5] items-center gap-[15px]"
                              >
                                <div className="h-[7px] w-[7px] rounded-full bg-[#e765ff]"></div>
                                <div className="flex justify-between w-full items-center my-3">
                                  <span className="text-sm">
                                    {plannerToggles[key].text}
                                  </span>
                                  <div className="flex">
                                    <input
                                      type="checkbox"
                                      id={plannerToggles[key].text}
                                      className="hidden"
                                      onChange={() => {
                                        plannerToggles[key].value =
                                          !plannerToggles[key].value;
                                        setPlannerToggles({ ...plannerToggles });
                                      }}
                                      checked={plannerToggles[key].value}
                                    />
                                    <label
                                      htmlFor={plannerToggles[key].text}
                                      className={`relative inline-block w-[78px] h-[28px] rounded-[20px] cursor-pointer transition-all ${plannerToggles[key].value
                                        ? "bg-[#ffefef] border border-[#ffbfbf]"
                                        : "bg-[#f4f4f4] border border-[#e5e5e5]"
                                        }`}
                                    >
                                      <span
                                        className={`absolute w-[18px] h-[18px] rounded-full top-[4px] transition-all ${plannerToggles[key].value
                                          ? "left-[54px] bg-[#e765ff]"
                                          : "left-[4px] bg-black/15"
                                          }`}
                                      ></span>
                                    </label>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <hr className="w-[84%] border-[0.5px] border-black/10 mx-auto" />

                    <ToggleSwitch
                      checked={quoteOrBible === "bible"}
                      onChange={handleVerseToggle}
                      name="Bible Verses"
                      id="toggleVerse"
                      dotColor="pink"
                    />
                    <hr className="w-[84%] border-[0.5px] border-black/10 mx-auto" />

                    <ToggleSwitch
                      checked={quoteOrBible === "quote"}
                      onChange={handleQuoteToggle}
                      name="Daily Affirmations"
                      id="toggleQuote"
                      dotColor="yellow"
                    />
                    <hr className="w-[84%] border-[0.5px] border-black/10 mx-auto" />

                    <ToggleSwitch
                      checked={displayTime}
                      onChange={() => {
                        toggleDisplayTime(!displayTime);
                        localStorage.setItem("showTime", JSON.stringify(!displayTime));
                      }}
                      name="Time"
                      id="toggleTime"
                      dotColor="lightBlue"
                    />
                    <hr className="w-[84%] border-[0.5px] border-black/10 mx-auto" />

                    <ToggleSwitch
                      checked={displayWeather}
                      onChange={() => {
                        toggleDisplayWeather(!displayWeather);
                        localStorage.setItem("showWeather", JSON.stringify(!displayWeather));
                      }}
                      name="Weather"
                      id="toggleWeather"
                      dotColor="blue"
                    />
                    <hr className="w-[84%] border-[0.5px] border-black/10 mx-auto" />

                    <ToggleSwitch
                      checked={twentyFourHours}
                      onChange={() => {
                        toggleTwentyFourHours(!twentyFourHours);
                        localStorage.setItem(
                          "twentyFourHours",
                          JSON.stringify(!twentyFourHours)
                        );
                      }}
                      name="24HR or 12HR"
                      id="toggleTwentyFour"
                      dotColor="green"
                    />
                    <hr className="w-[84%] border-[0.5px] border-black/10 mx-auto" />

                    <ToggleSwitch
                      checked={displayQuestion}
                      onChange={() => {
                        toggleDisplayQuestion(!displayQuestion);
                        localStorage.setItem("showQuestion", JSON.stringify(!displayQuestion));
                      }}
                      name="Daily Bliss"
                      id="toggleQuestions"
                      dotColor="pink"
                    />
                    <hr className="w-[84%] border-[0.5px] border-black/10 mx-auto" />

                    <ToggleSwitch
                      checked={gamification}
                      onChange={() => {
                        toggleGamification(!gamification);
                        localStorage.setItem("gamification", JSON.stringify(!gamification));
                      }}
                      name="Farm"
                      id="gamificationSwitch"
                      dotColor="blue"
                    />
                    <hr className="w-[84%] border-[0.5px] border-black/10 mx-auto" />

                    <ToggleSwitch
                      checked={autoPushToTomorrow}
                      onChange={() => {
                        toggleAutoPushToTomorrow(!autoPushToTomorrow);
                        localStorage.setItem(
                          "autoPushToTomorrow",
                          JSON.stringify(!autoPushToTomorrow)
                        );
                      }}
                      name="Auto push to tomorrow"
                      id="autoPushToTomorrow"
                      dotColor="green"
                    />
                  </div>
                </div>

                <div className="text-[11px] absolute w-full bottom-0 pt-[15px] text-left pb-[21px] pl-[55px] shadow-[0px_-4px_36px_rgba(53,54,54,0.19)] bg-[#fefafa] rounded-b-[20px]">
                  <p>Click the switch to hide the different options</p>
                  <p>Being displayed on your screen</p>
                </div>
              </div>

              <div className="w-[361px] relative">
                <div className="h-[428px] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                  <p className="text-[19px] font-normal mt-[13px] ml-8 text-left text-black">
                    Profile{" "}
                    <span className="text-[11px] text-[#b7b2b2] ml-[14px]">
                      Name . Email . Birthday
                    </span>
                  </p>

                  <div className="w-[361px] flex flex-col items-center pb-[30px]">
                    <div className="w-full mt-[15px]">
                      <SettingsInputField
                        form="settings"
                        name="name"
                        type="text"
                        dotColor="#ffd93b"
                      />

                      <SettingsInputField
                        form="settings"
                        name="email"
                        type="email"
                        validate={validateSettingEmail}
                        dotColor="#e765ff"
                      />

                      <div className="w-full flex items-center py-1 px-[30px] text-xs">
                        <div className="h-[7px] w-[7px] min-w-[7px] rounded-full bg-[#e765ff]"></div>
                        <div className="flex w-[calc(100%-33px)] justify-between ml-[14px]">
                          <select
                            value={dob.day}
                            onChange={(e) => setDob({ ...dob, day: e.target.value })}
                            className="w-[64px] h-[28px] rounded-full border border-[#fddfe0] bg-[#fef4f4] pl-[11px] text-[12px] text-[#9d9797] outline-none appearance-none bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAyNCAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3QgeD0iMC41IiB5PSIwLjUiIHdpZHRoPSIyMyIgaGVpZ2h0PSIxNCIgcng9IjciIGZpbGw9IndoaXRlIiBzdHJva2U9IiNGQUU0RTMiLz4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzE2MzVfNykiPgo8cGF0aCBkPSJNOSA2TDEyLjUgOUwxNiA2IiBzdHJva2U9ImJsYWNrIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KPC9nPgo8ZGVmcz4KPGNsaXBQYXRoIGlkPSJjbGlwMF8xNjM1XzciPgo8cmVjdCB3aWR0aD0iNyIgaGVpZ2h0PSI2IiBmaWxsPSJ3aGl0ZSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoOSA1KSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPgo=')] bg-[calc(100%-5px)] bg-no-repeat"
                          >
                            <option value="">DD</option>
                            {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                              <option key={day} value={day}>
                                {day}
                              </option>
                            ))}
                          </select>
                          <select
                            value={dob.month}
                            onChange={(e) => setDob({ ...dob, month: e.target.value })}
                            className="w-[112px] h-[28px] rounded-full border border-[#fddfe0] bg-[#fef4f4] pl-[11px] text-[12px] text-[#9d9797] outline-none appearance-none bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAyNCAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3QgeD0iMC41IiB5PSIwLjUiIHdpZHRoPSIyMyIgaGVpZ2h0PSIxNCIgcng9IjciIGZpbGw9IndoaXRlIiBzdHJva2U9IiNGQUU0RTMiLz4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzE2MzVfNykiPgo8cGF0aCBkPSJNOSA2TDEyLjUgOUwxNiA2IiBzdHJva2U9ImJsYWNrIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KPC9nPgo8ZGVmcz4KPGNsaXBQYXRoIGlkPSJjbGlwMF8xNjM1XzciPgo8cmVjdCB3aWR0aD0iNyIgaGVpZ2h0PSI2IiBmaWxsPSJ3aGl0ZSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoOSA1KSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPgo=')] bg-[calc(100%-5px)] bg-no-repeat"
                          >
                            <option value="">MM</option>
                            {monthNames.map(
                              (month, idx) => (
                                <option key={idx} value={idx + 1}>
                                  {month}
                                </option>
                              )
                            )}
                          </select>
                          <select
                            value={dob.year}
                            onChange={(e) => setDob({ ...dob, year: e.target.value })}
                            className="w-[76px] h-[28px] rounded-full border border-[#fddfe0] bg-[#fef4f4] pl-[11px] text-[12px] text-[#9d9797] outline-none appearance-none bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAyNCAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3QgeD0iMC41IiB5PSIwLjUiIHdpZHRoPSIyMyIgaGVpZ2h0PSIxNCIgcng9IjciIGZpbGw9IndoaXRlIiBzdHJva2U9IiNGQUU0RTMiLz4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzE2MzVfNykiPgo8cGF0aCBkPSJNOSA2TDEyLjUgOUwxNiA2IiBzdHJva2U9ImJsYWNrIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KPC9nPgo8ZGVmcz4KPGNsaXBQYXRoIGlkPSJjbGlwMF8xNjM1XzciPgo8cmVjdCB3aWR0aD0iNyIgaGVpZ2h0PSI2IiBmaWxsPSJ3aGl0ZSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoOSA1KSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPgo=')] bg-[calc(100%-5px)] bg-no-repeat"
                          >
                            <option value="">YY</option>
                            {Array.from({ length: 100 }, (_, i) => new Date().getFullYear() - i).map(
                              (year) => (
                                <option key={year} value={year}>
                                  {year}
                                </option>
                              )
                            )}
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="w-full h-px bg-[#fde5e5] mt-[21px]"></div>

                    <div className="flex flex-col items-center w-full">
                      <h3 className="mt-[15px] mb-[13px] text-left w-full pl-[34px] text-[19px]">
                        Update Password
                      </h3>

                      <SettingsPasswordField
                        form="settings"
                        name="newPassword"
                        placeholder="New Password"
                        validate={validatePassword}
                        dotColor="#65d6ff"
                      />

                      <SettingsPasswordField
                        form="settings"
                        name="currentPassword"
                        placeholder="Current Password"
                        validate={validatePassword}
                        dotColor="#65d6ff"
                      />

                      <div className="w-full h-px bg-[#fde5e5] mt-[21px]"></div>

                      <p className="text-xs leading-normal text-left ml-7 mt-3 w-[78%] pb-[15px] border-b border-[#f5f1f1] font-quicksand">
                        Name or password change? Hit save and watch magic! 🎩✨
                      </p>
                    </div>

                    <div className="w-full flex justify-center">
                      <button
                        onClick={handleSave}
                        disabled={saving || authLoading}
                        className="tracking-[5px] text-[13px] font-bold font-quicksand w-[264px] h-[28px] rounded-full text-white bg-gradient-to-r from-[#cc29f8] to-[#479ce7] mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {saving ? "SAVING..." : "SAVE"}
                      </button>
                    </div>

                    <div className="flex flex-col justify-start items-center w-[361px]">
                      <div className="flex flex-col justify-start items-start w-[361px] px-[38px] mt-[22px] border-t border-b border-[#fde5e5] py-[22px]">
                        <span className="text-[19px] mb-2.5 font-normal">
                          Update Subscription
                        </span>
                        <span className="font-quicksand text-xs leading-normal text-[#6c6c6c] text-left ml-4">
                          Send us a message and ill make that magic happen! In the chat or
                          email hi@beatific.co
                        </span>
                      </div>

                      <div className="w-full flex justify-center">
                        <button
                          onClick={handleLogout}
                          className="w-[264px] h-[28px] border border-[#f1e2ff] rounded-full text-[#949494] font-quicksand font-bold text-[10px] tracking-[5px] mt-[35px] mb-[30px]"
                        >
                          LOG OUT
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div
        ref={settingsBtnRef}
        className={`m-[13px] w-[19px] h-[19px] transition-opacity duration-300 ${buttonFaded ? "opacity-[0.04]" : "opacity-100"
          } ${visible ? "scale-100" : ""}`}
        style={{ transition: "0.3s" }}
      >
        <button onClick={toggleSettings} className="w-full h-full" id="doNotClose">
          {!visible && <img src={screw} alt="settings" id="doNotClose" />}
          {visible && (
            <div className="w-6 h-6 rounded-full cursor-pointer bg-white flex justify-center items-center transition-all hover:bg-black group" id="doNotClose">
              <img
                src={defaultCloseIcon}
                alt="close"
                className="max-w-6 max-h-6 group-hover:invert"
                id="doNotClose"
              />
            </div>
          )}
        </button>
      </div>
    </div>
  );
};

export default Settings;