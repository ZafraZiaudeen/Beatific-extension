import React, { useState, useEffect, useRef } from "react";
import { Tooltip } from "@mui/material";
import anims from "../animations.module.css";
import localStyles from "./Exercise.module.css";

interface ExcersiceUIProps {
  styles?: Record<string, string>;
  selectedTheme: any;
  planData: any;
  updatePlanField: (field: string, value: unknown) => void;
  plannerToggles: {
    exercise?: { value: boolean };
    meditaion?: { value: boolean };
    relaxation?: { value: boolean };
    water?: { value: boolean };
    breakfast?: { value: boolean };
    lunch?: { value: boolean };
    dinner?: { value: boolean };
    [key: string]: { value: boolean } | undefined;
  };
}

export default function ExcersiceUI({
  styles: externalStyles,
  selectedTheme,
  planData,
  updatePlanField,
  plannerToggles,
}: ExcersiceUIProps) {
  const styles = { ...externalStyles, ...localStyles };
  const parentElem = useRef<HTMLDivElement>(null);
  const [exerciseHovered, setExerciseHovered] = useState(false);
  const [meditationHovered, setMeditationHovered] = useState(false);
  const [relaxationHovered, setRelaxationHovered] = useState(false);
  const [exerciseInfoOpen, setExerciseInfoOpen] = useState(false);
  const [meditationInfoOpen, setMeditationInfoOpen] = useState(false);
  const [relaxationInfoOpen, setRelaxationInfoOpen] = useState(false);

  const exercise = plannerToggles?.exercise?.value;
  const meditation = plannerToggles?.meditaion?.value;
  const relaxation = plannerToggles?.relaxation?.value;

  const exerciseValue = planData.exercise || false;
  const meditationValue = planData.meditation || false;
  const relaxationValue = planData.relaxation || false;

  const [exerciseClass, setExerciseClass] = useState(
    exercise ? `${styles.checkSection} ${anims.scaleUpCenter}` : `${styles.checkSection} ${anims.scaleOutCenter}`
  );
  const [meditationClass, setMeditationClass] = useState(
    meditation ? `${styles.checkSection} ${anims.scaleUpCenter}` : `${styles.checkSection} ${anims.scaleOutCenter}`
  );
  const [relaxationClass, setRelaxationClass] = useState(
    relaxation ? `${styles.checkSection} ${anims.scaleUpCenter}` : `${styles.checkSection} ${anims.scaleOutCenter}`
  );

  const handleExerciseChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updatePlanField("exercise", e.target.checked);
  };

  const handleMeditationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updatePlanField("meditation", e.target.checked);
  };

  const handleRelaxationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updatePlanField("relaxation", e.target.checked);
  };

  useEffect(() => {
    setExerciseClass(
      exercise ? `${styles.checkSection} ${anims.scaleUpCenter}` : `${styles.checkSection} ${anims.scaleOutCenter}`
    );
    setMeditationClass(
      meditation ? `${styles.checkSection} ${anims.scaleUpCenter}` : `${styles.checkSection} ${anims.scaleOutCenter}`
    );
    setRelaxationClass(
      relaxation ? `${styles.checkSection} ${anims.scaleUpCenter}` : `${styles.checkSection} ${anims.scaleOutCenter}`
    );
  }, [plannerToggles, styles.checkSection, exercise, meditation, relaxation]);

  useEffect(() => {
    if (!parentElem.current) return;
    const elems = parentElem.current.children;
    let currentPos = 1;
    for (const e of Array.from(elems)) {
      const elem = e as HTMLElement;
      if (currentPos === 1) elem.style.justifyContent = "flex-start";
      if (currentPos === 2) elem.style.justifyContent = "center";
      if (currentPos === 3) elem.style.justifyContent = "flex-end";
      currentPos++;
    }
  }, [exercise, meditation, relaxation, parentElem]);

  const isMeals =
    plannerToggles?.breakfast?.value ||
    plannerToggles?.lunch?.value ||
    plannerToggles?.dinner?.value;

  return (
    <div
      className={styles.exerciseMeditationAndRelaxation}
      ref={parentElem}
      id="exerciseSection"
      style={!plannerToggles?.water?.value && !isMeals ? { marginTop: "36px" } : {}}
    >
      {exercise && (
        <div 
          className={`${exerciseClass} ${styles.sectionName}`} 
          data-valid={exercise}
          onMouseEnter={() => setExerciseHovered(true)}
          onMouseLeave={() => setExerciseHovered(false)}
        >
          <label htmlFor="exercise" className={styles.checkLabel}>
            <input
              type="checkbox"
              name="exercise"
              id="exercise"
              checked={exerciseValue}
              onChange={handleExerciseChange}
            />
            <span className={`${styles.checkCircle} ${exerciseValue ? styles.checked : ''}`}></span>
            <span style={{ color: selectedTheme.text, display: "flex", alignItems: "center" }}>
              EXERCISE
              {exerciseHovered}
            </span>
          </label>
          <Tooltip 
            title={
              <div style={{ padding: "8px 12px" }}>
                <div style={{ fontWeight: 600, marginBottom: "4px" }}>EXERCISE</div>
                <div style={{ fontSize: "12px" }}>Track your physical activity! Mark this when you complete your workout or exercise routine.</div>
              </div>
            }
            open={exerciseInfoOpen}
            onClose={() => setExerciseInfoOpen(false)}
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
              className={`${styles.questionIconButton} ${exerciseInfoOpen ? styles.activeIcon : ''}`}
              id="doNotClose"
              onClick={(e) => {
                e.preventDefault();
                setExerciseInfoOpen(!exerciseInfoOpen);
              }}
            />
          </Tooltip>
        </div>
      )}

      {meditation && (
        <div 
          className={`${meditationClass} ${styles.sectionName}`} 
          data-valid={meditation}
          onMouseEnter={() => setMeditationHovered(true)}
          onMouseLeave={() => setMeditationHovered(false)}
        >
          <label htmlFor="meditation" className={styles.checkLabel}>
            <input
              type="checkbox"
              name="meditation"
              id="meditation"
              checked={meditationValue}
              onChange={handleMeditationChange}
            />
            <span className={`${styles.checkCircle} ${meditationValue ? styles.checked : ''}`}></span>
            <span style={{ color: selectedTheme.text, display: "flex", alignItems: "center" }}>
              MEDITATION
              {meditationHovered }
            </span>
          </label>
          <Tooltip 
            title={
              <div style={{ padding: "8px 12px" }}>
                <div style={{ fontWeight: 600, marginBottom: "4px" }}>MEDITATION</div>
                <div style={{ fontSize: "12px" }}>Practice mindfulness! Check this off when you complete your meditation session.</div>
              </div>
            }
            open={meditationInfoOpen}
            onClose={() => setMeditationInfoOpen(false)}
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
              className={`${styles.questionIconButton} ${meditationInfoOpen ? styles.activeIcon : ''}`}
              id="doNotClose"
              onClick={(e) => {
                e.preventDefault();
                setMeditationInfoOpen(!meditationInfoOpen);
              }}
            />
          </Tooltip>
        </div>
      )}

      {relaxation && (
        <div 
          className={`${relaxationClass} ${styles.relaxation} ${styles.sectionName}`} 
          data-valid={relaxation}
          onMouseEnter={() => setRelaxationHovered(true)}
          onMouseLeave={() => setRelaxationHovered(false)}
        >
          <label htmlFor="relaxation" className={styles.checkLabel}>
            <input
              type="checkbox"
              name="relaxation"
              id="relaxation"
              checked={relaxationValue}
              onChange={handleRelaxationChange}
            />
            <span className={`${styles.checkCircle} ${relaxationValue ? styles.checked : ''}`}></span>
            <span style={{ color: selectedTheme.text, display: "flex", alignItems: "center" }}>
              RELAXATION
              {relaxationHovered}
            </span>
          </label>
          <Tooltip 
            title={
              <div style={{ padding: "8px 12px" }}>
                <div style={{ fontWeight: 600, marginBottom: "4px" }}>RELAXATION</div>
                <div style={{ fontSize: "12px" }}>Take time to unwind! Mark this when you engage in relaxing activities.</div>
              </div>
            }
            open={relaxationInfoOpen}
            onClose={() => setRelaxationInfoOpen(false)}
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
              className={`${styles.questionIconButton} ${relaxationInfoOpen ? styles.activeIcon : ''}`}
              id="doNotClose"
              onClick={(e) => {
                e.preventDefault();
                setRelaxationInfoOpen(!relaxationInfoOpen);
              }}
            />
          </Tooltip>
        </div>
      )}
    </div>
  );
}
