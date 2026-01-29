import React, { useState, useRef, useMemo } from "react";
import { useAppSelector } from "@/api/hooks";
import { Tooltip } from "@mui/material";
import TrashIcon from "@/assets/images/trashIcon.svg?react";
import PlusIcon from "@/assets/images/plusIcon.svg?react";

interface MealItem {
  meal: string;
  calories: string;
}

interface Theme {
  text: string;
  background: string;
  borders: string;
  inputText: string;
}

interface PlanData {
  breakfast?: MealItem | MealItem[];
  lunch?: MealItem | MealItem[];
  dinner?: MealItem | MealItem[];
  [key: string]: unknown;
}

interface MealsUIProps {
  styles?: Record<string, string>;
  selectedTheme: Theme;
  planData: PlanData;
  updatePlanField: (field: string, value: unknown) => void;
  plannerToggles: {
    breakfast?: { value: boolean };
    lunch?: { value: boolean };
    dinner?: { value: boolean };
    calories?: { value: boolean };
    [key: string]: { value: boolean } | undefined;
  };
  goToNextElement?: (e: React.KeyboardEvent) => void;
}

export default function MealsUI({
  selectedTheme,
  planData,
  updatePlanField,
  plannerToggles,
}: MealsUIProps) {
  const mealsRef = useRef<HTMLDivElement>(null);
  const [onHover, setOnHover] = useState(false);
  const [breakfastInfoOpen, setBreakfastInfoOpen] = useState(false);
  const [lunchInfoOpen, setLunchInfoOpen] = useState(false);
  const [dinnerInfoOpen, setDinnerInfoOpen] = useState(false);

  const breakfastValues = Array.isArray(planData.breakfast)
    ? planData.breakfast
    : planData.breakfast
      ? [planData.breakfast]
      : [{ meal: "", calories: "" }];
  const lunchValues = Array.isArray(planData.lunch)
    ? planData.lunch
    : planData.lunch
      ? [planData.lunch]
      : [{ meal: "", calories: "" }];
  const dinnerValues = Array.isArray(planData.dinner)
    ? planData.dinner
    : planData.dinner
      ? [planData.dinner]
      : [{ meal: "", calories: "" }];

  const breakfast = plannerToggles?.breakfast?.value;
  const lunch = plannerToggles?.lunch?.value;
  const dinner = plannerToggles?.dinner?.value;
  const settingsDisplayCalories = useAppSelector((state) => state.settings.displayCalories);
  const showCalories = (plannerToggles?.calories?.value ?? true) && settingsDisplayCalories;

  const childrenCount = useMemo(() => {
    let count = 0;
    if (breakfast) count++;
    if (lunch) count++;
    if (dinner) count++;
    return count || 1;
  }, [breakfast, lunch, dinner]);

  const handleBreakfastTextChange = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const list = breakfastValues.map((item, i) =>
      i === idx ? { ...item, meal: e.target.value } : { ...item }
    );
    updatePlanField("breakfast", list);
  };

  const handleLunchTextChange = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const list = lunchValues.map((item, i) =>
      i === idx ? { ...item, meal: e.target.value } : { ...item }
    );
    updatePlanField("lunch", list);
  };

  const handleDinnerTextChange = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const list = dinnerValues.map((item, i) =>
      i === idx ? { ...item, meal: e.target.value } : { ...item }
    );
    updatePlanField("dinner", list);
  };

  const handleBreakfastCalChange = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const list = breakfastValues.map((item, i) =>
      i === idx ? { ...item, calories: e.target.value } : { ...item }
    );
    updatePlanField("breakfast", list);
  };

  const handleLunchCalChange = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const list = lunchValues.map((item, i) =>
      i === idx ? { ...item, calories: e.target.value } : { ...item }
    );
    updatePlanField("lunch", list);
  };

  const handleDinnerCalChange = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const list = dinnerValues.map((item, i) =>
      i === idx ? { ...item, calories: e.target.value } : { ...item }
    );
    updatePlanField("dinner", list);
  };

  const handleBreakfastAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    const list = [...breakfastValues.map((item) => ({ ...item })), { meal: "", calories: "" }];
    updatePlanField("breakfast", list);
  };

  const handleLunchMealAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    const list = [...lunchValues.map((item) => ({ ...item })), { meal: "", calories: "" }];
    updatePlanField("lunch", list);
  };

  const handleDinnerMealAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    const list = [...dinnerValues.map((item) => ({ ...item })), { meal: "", calories: "" }];
    updatePlanField("dinner", list);
  };

  const handleBreakfastDelete = (e: React.MouseEvent, idx: number) => {
    e.preventDefault();
    if (breakfastValues.length > 1) {
      const list = breakfastValues.filter((_, i) => i !== idx).map((item) => ({ ...item }));
      updatePlanField("breakfast", list);
    } else {
      updatePlanField("breakfast", [{ meal: "", calories: "" }]);
    }
  };

  const handleLunchDelete = (e: React.MouseEvent, idx: number) => {
    e.preventDefault();
    if (lunchValues.length > 1) {
      const list = lunchValues.filter((_, i) => i !== idx).map((item) => ({ ...item }));
      updatePlanField("lunch", list);
    } else {
      updatePlanField("lunch", [{ meal: "", calories: "" }]);
    }
  };

  const handleDinnerDelete = (e: React.MouseEvent, idx: number) => {
    e.preventDefault();
    if (dinnerValues.length > 1) {
      const list = dinnerValues.filter((_, i) => i !== idx).map((item) => ({ ...item }));
      updatePlanField("dinner", list);
    } else {
      updatePlanField("dinner", [{ meal: "", calories: "" }]);
    }
  };

  return (
    <div
      ref={mealsRef}
      id="mealsSection"
      className="ml-[51px] mt-[54px] px-5 flex items-start justify-between gap-[22px] w-[603px] box-border max-md:items-center max-md:!justify-center max-md:flex-wrap max-md:gap-[30px] max-md:!ml-0 max-md:!mr-0"
    >
      {breakfast && (
        <div
          className="group min-w-[184px] w-0 transition-all duration-300 ease-in-out"
          style={{ width: `${100 / childrenCount}%` }}
        >
          <div className="section-name relative flex items-center gap-x-[13px] w-full pr-[15px] justify-between">
            <span className="tracking-[1px]" style={{ color: selectedTheme.text }}>
              BREAKFAST
            </span>
            <Tooltip
              title={
                <div style={{ padding: "8px 12px" }}>
                  <div style={{ fontWeight: 600, marginBottom: "4px" }}>BREAKFAST</div>
                  <div style={{ fontSize: "12px" }}>
                    Start your day right! Log your breakfast meals and track your calorie intake.
                  </div>
                </div>
              }
              open={breakfastInfoOpen}
              onClose={() => setBreakfastInfoOpen(false)}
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
                className={`question-icon-btn ${breakfastInfoOpen ? "active-icon" : ""}`}
                id="doNotClose"
                onClick={(e) => {
                  e.preventDefault();
                  setBreakfastInfoOpen(!breakfastInfoOpen);
                }}
              />
            </Tooltip>
            {showCalories && (
              <label
                className="w-[45px] transition-opacity duration-300 ease-in-out"
                style={{ color: selectedTheme.text }}
              >
                <span className="cal-short">CAL</span>
                <span className="cal-full hidden">Calories</span>
              </label>
            )}
          </div>
          {breakfastValues?.map((item: MealItem, idx: number) => (
            <div key={idx} className="group/input flex items-end">
              <input
                type="text"
                name="breakfastMeal"
                id="breakfastMeal"
                style={{
                  background: selectedTheme.background,
                  borderBottom: selectedTheme.borders,
                  color: selectedTheme.inputText,
                }}
                value={item?.meal || ""}
                onChange={(e) => handleBreakfastTextChange(e, idx)}
                className="w-full h-[30.5px] border-l-0 border-r-0 border-t-0 outline-none font-sans text-sm p-[3px] transition-all duration-300 ease-in-out"
              />
              {showCalories && (
                <>
                  <div className="text-[#e5e5e5] ml-1 mr-[1px]">/</div>
                  <input
                    type="text"
                    name="breakfastCalories"
                    id="breakfastCalories"
                    value={item?.calories || ""}
                    onChange={(e) => handleBreakfastCalChange(e, idx)}
                    style={{
                      background: selectedTheme.background,
                      borderBottom: selectedTheme.borders,
                      color: selectedTheme.inputText,
                    }}
                    className="w-[45px] h-[30.5px] text-center border-l-0 border-r-0 border-t-0 outline-none font-sans text-sm p-[3px] transition-all duration-300 ease-in-out"
                  />
                </>
              )}
              <button
                onClick={(e) => handleBreakfastDelete(e, idx)}
                className="deleteIcon opacity-0 group-hover/input:opacity-100 transition-opacity duration-300"
                onMouseEnter={() => setOnHover(true)}
                onMouseLeave={() => setOnHover(false)}
              >
                <TrashIcon
                  style={{ fill: onHover ? "#000" : "#fff", stroke: onHover ? "black" : "#888888" }}
                  className="deleteIcon"
                />
              </button>
            </div>
          ))}
          <button
            onClick={handleBreakfastAdd}
            className="mt-[14px] opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out"
          >
            <PlusIcon className="w-[17px] h-[17px] stroke-white bg-black border-black rounded-full" />
          </button>
        </div>
      )}

      {lunch && (
        <div
          className="group min-w-[184px] w-0 transition-all duration-300 ease-in-out"
          style={{ width: `${100 / childrenCount}%` }}
        >
          <div className="section-name relative flex items-center gap-x-[13px] w-full pr-[15px] justify-between">
            <span className="tracking-[1px]" style={{ color: selectedTheme.text }}>
              LUNCH
            </span>
            <Tooltip
              title={
                <div style={{ padding: "8px 12px" }}>
                  <div style={{ fontWeight: 600, marginBottom: "4px" }}>LUNCH</div>
                  <div style={{ fontSize: "12px" }}>
                    Keep fueled during the day! Record your lunch meals and monitor your calorie
                    intake.
                  </div>
                </div>
              }
              open={lunchInfoOpen}
              onClose={() => setLunchInfoOpen(false)}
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
                className={`question-icon-btn ${lunchInfoOpen ? "active-icon" : ""}`}
                id="doNotClose"
                onClick={(e) => {
                  e.preventDefault();
                  setLunchInfoOpen(!lunchInfoOpen);
                }}
              />
            </Tooltip>
            {showCalories && (
              <label
                className="w-[45px] transition-opacity duration-300 ease-in-out"
                style={{ color: selectedTheme.text }}
              >
                <span className="cal-short">CAL</span>
                <span className="cal-full hidden">Calories</span>
              </label>
            )}
          </div>
          {lunchValues?.map((item: MealItem, idx: number) => (
            <div key={idx} className="group/input flex items-end">
              <input
                type="text"
                name="lunchMeal"
                id="lunchMeal"
                style={{
                  background: selectedTheme.background,
                  borderBottom: selectedTheme.borders,
                  color: selectedTheme.inputText,
                }}
                value={item?.meal || ""}
                onChange={(e) => handleLunchTextChange(e, idx)}
                className="w-full h-[30.5px] border-l-0 border-r-0 border-t-0 outline-none font-sans text-sm p-[3px] transition-all duration-300 ease-in-out"
              />
              {showCalories && (
                <>
                  <div className="text-[#e5e5e5] ml-1 mr-[1px]">/</div>
                  <input
                    type="text"
                    name="lunchCalories"
                    id="lunchCalories"
                    value={item?.calories || ""}
                    onChange={(e) => handleLunchCalChange(e, idx)}
                    style={{
                      background: selectedTheme.background,
                      borderBottom: selectedTheme.borders,
                      color: selectedTheme.inputText,
                    }}
                    className="w-[45px] h-[30.5px] text-center border-l-0 border-r-0 border-t-0 outline-none font-sans text-sm p-[3px] transition-all duration-300 ease-in-out"
                  />
                </>
              )}
              <button
                onClick={(e) => handleLunchDelete(e, idx)}
                className="deleteIcon opacity-0 group-hover/input:opacity-100 transition-opacity duration-300"
                onMouseEnter={() => setOnHover(true)}
                onMouseLeave={() => setOnHover(false)}
              >
                <TrashIcon
                  style={{ fill: onHover ? "#000" : "#fff", stroke: onHover ? "black" : "#888888" }}
                  className="deleteIcon"
                />
              </button>
            </div>
          ))}
          <button
            onClick={handleLunchMealAdd}
            className="mt-[14px] opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out"
          >
            <PlusIcon className="w-[17px] h-[17px] stroke-white bg-black border-black rounded-full" />
          </button>
        </div>
      )}

      {dinner && (
        <div
          className="group min-w-[184px] w-0 transition-all duration-300 ease-in-out"
          style={{ width: `${100 / childrenCount}%` }}
        >
          <div className="section-name relative flex items-center gap-x-[13px] w-full pr-[15px] justify-between">
            <span className="tracking-[1px]" style={{ color: selectedTheme.text }}>
              DINNER
            </span>
            <Tooltip
              title={
                <div style={{ padding: "8px 12px" }}>
                  <div style={{ fontWeight: 600, marginBottom: "4px" }}>DINNER</div>
                  <div style={{ fontSize: "12px" }}>
                    End your day well! Log your dinner meals and track your daily calorie intake.
                  </div>
                </div>
              }
              open={dinnerInfoOpen}
              onClose={() => setDinnerInfoOpen(false)}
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
                className={`question-icon-btn ${dinnerInfoOpen ? "active-icon" : ""}`}
                id="doNotClose"
                onClick={(e) => {
                  e.preventDefault();
                  setDinnerInfoOpen(!dinnerInfoOpen);
                }}
              />
            </Tooltip>
            {showCalories && (
              <label
                className="w-[45px] transition-opacity duration-300 ease-in-out"
                style={{ color: selectedTheme.text }}
              >
                <span className="cal-short">CAL</span>
                <span className="cal-full hidden">Calories</span>
              </label>
            )}
          </div>
          {dinnerValues?.map((item: MealItem, idx: number) => (
            <div key={idx} className="group/input flex items-end">
              <input
                type="text"
                name="dinnerMeal"
                id="dinnerMeal"
                style={{
                  background: selectedTheme.background,
                  borderBottom: selectedTheme.borders,
                  color: selectedTheme.inputText,
                }}
                value={item?.meal || ""}
                onChange={(e) => handleDinnerTextChange(e, idx)}
                className="w-full h-[30.5px] border-l-0 border-r-0 border-t-0 outline-none font-sans text-sm p-[3px] transition-all duration-300 ease-in-out"
              />
              {showCalories && (
                <>
                  <div className="text-[#e5e5e5] ml-1 mr-[1px]">/</div>
                  <input
                    type="text"
                    name="dinnerCalories"
                    id="dinnerCalories"
                    value={item?.calories || ""}
                    onChange={(e) => handleDinnerCalChange(e, idx)}
                    style={{
                      background: selectedTheme.background,
                      borderBottom: selectedTheme.borders,
                      color: selectedTheme.inputText,
                    }}
                    className="w-[45px] h-[30.5px] text-center border-l-0 border-r-0 border-t-0 outline-none font-sans text-sm p-[3px] transition-all duration-300 ease-in-out"
                  />
                </>
              )}
              <button
                onClick={(e) => handleDinnerDelete(e, idx)}
                className="deleteIcon opacity-0 group-hover/input:opacity-100 transition-opacity duration-300"
                onMouseEnter={() => setOnHover(true)}
                onMouseLeave={() => setOnHover(false)}
              >
                <TrashIcon
                  style={{ fill: onHover ? "#000" : "#fff", stroke: onHover ? "black" : "#888888" }}
                  className="deleteIcon"
                />
              </button>
            </div>
          ))}
          <button
            onClick={handleDinnerMealAdd}
            className="mt-[14px] opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out"
          >
            <PlusIcon className="w-[17px] h-[17px] stroke-white bg-black border-black rounded-full" />
          </button>
        </div>
      )}
    </div>
  );
}
