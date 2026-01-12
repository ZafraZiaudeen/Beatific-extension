import React, { useState, useRef, useEffect } from "react";
import { Tooltip } from "@mui/material";
import localStyles from "./Meals.module.css";

interface MealsUIProps {
  styles?: Record<string, string>;
  selectedTheme: any;
  planData: any;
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

// Trash icon component
const Trash: React.FC<{ color: string }> = ({ color }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill={color || "transparent"}
    xmlns="http://www.w3.org/2000/svg"
    className="deleteIcon"
  >
    <path
      d="M10 17C13.866 17 17 13.866 17 10C17 6.13401 13.866 3 10 3C6.13401 3 3 6.13401 3 10C3 13.866 6.13401 17 10 17Z"
      fill={color || "white"}
      stroke={color === "#000" ? "black" : "#888888"}
      className="deleteIcon"
    />
    <path
      d="M12.9602 7.04883L11.4824 8.52659"
      stroke={color === "#000" ? "#fff" : "#000"}
      strokeLinecap="round"
      className="deleteIcon"
    />
    <path
      d="M10.0034 10.002L7.04785 12.9575"
      stroke={color === "#000" ? "#fff" : "#000"}
      strokeLinecap="round"
      className="deleteIcon"
    />
    <path
      d="M7.0415 7.04492L12.9628 12.9662"
      stroke={color === "#000" ? "#fff" : "#000"}
      strokeLinecap="round"
      className="deleteIcon"
    />
  </svg>
);

export default function MealsUI({
  styles: externalStyles,
  selectedTheme,
  planData,
  updatePlanField,
  plannerToggles,
  goToNextElement: _goToNextElement,
}: MealsUIProps) {
  const styles = { ...externalStyles, ...localStyles };
  const mealsRef = useRef<HTMLDivElement>(null);
  const [onHover, setOnHover] = useState(false);
  const [breakfastInfoOpen, setBreakfastInfoOpen] = useState(false);
  const [lunchInfoOpen, setLunchInfoOpen] = useState(false);
  const [dinnerInfoOpen, setDinnerInfoOpen] = useState(false);

  // Ensure values are always arrays
  const breakfastValues = Array.isArray(planData.breakfast)
    ? planData.breakfast
    : (planData.breakfast ? [planData.breakfast] : [{ meal: "", calories: "" }]);
  const lunchValues = Array.isArray(planData.lunch)
    ? planData.lunch
    : (planData.lunch ? [planData.lunch] : [{ meal: "", calories: "" }]);
  const dinnerValues = Array.isArray(planData.dinner)
    ? planData.dinner
    : (planData.dinner ? [planData.dinner] : [{ meal: "", calories: "" }]);

  const breakfast = plannerToggles?.breakfast?.value;
  const lunch = plannerToggles?.lunch?.value;
  const dinner = plannerToggles?.dinner?.value;

  const [childrenCount, setChildrenCount] = useState(3);

  useEffect(() => {
    let count = 0;
    if (breakfast) count++;
    if (lunch) count++;
    if (dinner) count++;
    setChildrenCount(count || 1);
  }, [breakfast, lunch, dinner]);

  // Handlers
  const handleBreakfastTextChange = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const list = [...breakfastValues];
    list[idx].meal = e.target.value;
    updatePlanField("breakfast", list);
  };

  const handleLunchTextChange = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const list = [...lunchValues];
    list[idx].meal = e.target.value;
    updatePlanField("lunch", list);
  };

  const handleDinnerTextChange = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const list = [...dinnerValues];
    list[idx].meal = e.target.value;
    updatePlanField("dinner", list);
  };

  const handleBreakfastCalChange = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const list = [...breakfastValues];
    list[idx].calories = e.target.value;
    updatePlanField("breakfast", list);
  };

  const handleLunchCalChange = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const list = [...lunchValues];
    list[idx].calories = e.target.value;
    updatePlanField("lunch", list);
  };

  const handleDinnerCalChange = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const list = [...dinnerValues];
    list[idx].calories = e.target.value;
    updatePlanField("dinner", list);
  };

  const handleBreakfastAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    const list = [...breakfastValues, { meal: "", calories: "" }];
    updatePlanField("breakfast", list);
  };

  const handleLunchMealAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    const list = [...lunchValues, { meal: "", calories: "" }];
    updatePlanField("lunch", list);
  };

  const handleDinnerMealAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    const list = [...dinnerValues, { meal: "", calories: "" }];
    updatePlanField("dinner", list);
  };

  const handleBreakfastDelete = (e: React.MouseEvent, idx: number) => {
    e.preventDefault();
    const list = [...breakfastValues];
    if (list.length > 1) {
      list.splice(idx, 1);
    } else {
      list[idx] = { meal: "", calories: "" };
    }
    updatePlanField("breakfast", list);
  };

  const handleLunchDelete = (e: React.MouseEvent, idx: number) => {
    e.preventDefault();
    const list = [...lunchValues];
    if (list.length > 1) {
      list.splice(idx, 1);
    } else {
      list[idx] = { meal: "", calories: "" };
    }
    updatePlanField("lunch", list);
  };

  const handleDinnerDelete = (e: React.MouseEvent, idx: number) => {
    e.preventDefault();
    const list = [...dinnerValues];
    if (list.length > 1) {
      list.splice(idx, 1);
    } else {
      list[idx] = { meal: "", calories: "" };
    }
    updatePlanField("dinner", list);
  };

  return (
    <div className={styles.meals} ref={mealsRef} id="mealsSection">
      {breakfast && (
        <div className={styles.meal} style={{ width: `${100 / childrenCount}%` }}>
           <div className={`${styles.mealLabels} ${styles.sectionName}`}>
             <span style={{ color: selectedTheme.text }}>BREAKFAST</span>
             <Tooltip
               title={
                 <div style={{ padding: "8px 12px" }}>
                   <div style={{ fontWeight: 600, marginBottom: "4px" }}>BREAKFAST</div>
                   <div style={{ fontSize: "12px" }}>Start your day right! Log your breakfast meals and track your calorie intake.</div>
                 </div>
               }
               open={breakfastInfoOpen}
               onClose={() => setBreakfastInfoOpen(false)}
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
                 className={`${styles.questionIconButton} ${breakfastInfoOpen ? styles.activeIcon : ''}`}
                 id="doNotClose"
                 onClick={(e) => {
                   e.preventDefault();
                   setBreakfastInfoOpen(!breakfastInfoOpen);
                 }}
               />
             </Tooltip>
             <label className={styles.calText} style={{ color: selectedTheme.text }}>
               CAL
             </label>
           </div>
          {breakfastValues?.map((item: any, idx: number) => (
            <div key={idx} className={styles.mealInput}>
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
                className={styles.mealText}
              />
              <div className={styles.mealDot}>/</div>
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
                  className={styles.caloriesText}
                />
              <button
                onClick={(e) => handleBreakfastDelete(e, idx)}
                className="deleteIcon"
                onMouseEnter={() => setOnHover(true)}
                onMouseLeave={() => setOnHover(false)}
              >
                <Trash color={onHover ? "#000" : "#fff"} />
              </button>
            </div>
          ))}
          <button onClick={handleBreakfastAdd} style={{ marginTop: "14px" }} className={styles.addMealBtn}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
        </div>
      )}

      {lunch && (
        <div className={styles.meal} style={{ width: `${100 / childrenCount}%` }}>
           <div className={`${styles.mealLabels} ${styles.sectionName}`}>
             <span style={{ color: selectedTheme.text }}>LUNCH</span>
             <Tooltip
               title={
                 <div style={{ padding: "8px 12px" }}>
                   <div style={{ fontWeight: 600, marginBottom: "4px" }}>LUNCH</div>
                   <div style={{ fontSize: "12px" }}>Keep fueled during the day! Record your lunch meals and monitor your calorie intake.</div>
                 </div>
               }
               open={lunchInfoOpen}
               onClose={() => setLunchInfoOpen(false)}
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
                 className={`${styles.questionIconButton} ${lunchInfoOpen ? styles.activeIcon : ''}`}
                 id="doNotClose"
                 onClick={(e) => {
                   e.preventDefault();
                   setLunchInfoOpen(!lunchInfoOpen);
                 }}
               />
             </Tooltip>
             <label className={styles.calText} style={{ color: selectedTheme.text }}>
               CAL
             </label>
           </div>
          {lunchValues?.map((item: any, idx: number) => (
            <div key={idx} className={styles.mealInput}>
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
                className={styles.mealText}
              />
              <div className={styles.mealDot}>/</div>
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
                  className={styles.caloriesText}
                />
              <button
                onClick={(e) => handleLunchDelete(e, idx)}
                className="deleteIcon"
                onMouseEnter={() => setOnHover(true)}
                onMouseLeave={() => setOnHover(false)}
              >
                <Trash color={onHover ? "#000" : "#fff"} />
              </button>
            </div>
          ))}
          <button onClick={handleLunchMealAdd} style={{ marginTop: "14px" }} className={styles.addMealBtn}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
        </div>
      )}

      {dinner && (
        <div className={styles.meal} style={{ width: `${100 / childrenCount}%` }}>
           <div className={`${styles.mealLabels} ${styles.sectionName}`}>
             <span style={{ color: selectedTheme.text }}>DINNER</span>
             <Tooltip
               title={
                 <div style={{ padding: "8px 12px" }}>
                   <div style={{ fontWeight: 600, marginBottom: "4px" }}>DINNER</div>
                   <div style={{ fontSize: "12px" }}>End your day well! Log your dinner meals and track your daily calorie intake.</div>
                 </div>
               }
               open={dinnerInfoOpen}
               onClose={() => setDinnerInfoOpen(false)}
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
                 className={`${styles.questionIconButton} ${dinnerInfoOpen ? styles.activeIcon : ''}`}
                 id="doNotClose"
                 onClick={(e) => {
                   e.preventDefault();
                   setDinnerInfoOpen(!dinnerInfoOpen);
                 }}
               />
             </Tooltip>
             <label className={styles.calText} style={{ color: selectedTheme.text }}>
               CAL
             </label>
           </div>
          {dinnerValues?.map((item: any, idx: number) => (
            <div key={idx} className={styles.mealInput}>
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
                className={styles.mealText}
              />
              <div className={styles.mealDot}>/</div>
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
                  className={styles.caloriesText}
                />
              <button
                onClick={(e) => handleDinnerDelete(e, idx)}
                className="deleteIcon"
                onMouseEnter={() => setOnHover(true)}
                onMouseLeave={() => setOnHover(false)}
              >
                <Trash color={onHover ? "#000" : "#fff"} />
              </button>
            </div>
          ))}
          <button onClick={handleDinnerMealAdd} style={{ marginTop: "14px" }} className={styles.addMealBtn}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
