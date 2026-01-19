import React, { useState, useEffect, useRef } from "react";
import { Tooltip } from "@mui/material";
import checkMark from "@/assets/images/checkMark.svg";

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
  selectedTheme,
  planData,
  updatePlanField,
  plannerToggles,
}: ExcersiceUIProps) {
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

  const [exerciseAnim, setExerciseAnim] = useState(exercise ? "animate-scale-up-center" : "animate-scale-out-center");
  const [meditationAnim, setMeditationAnim] = useState(meditation ? "animate-scale-up-center" : "animate-scale-out-center");
  const [relaxationAnim, setRelaxationAnim] = useState(relaxation ? "animate-scale-up-center" : "animate-scale-out-center");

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
    setExerciseAnim(exercise ? "animate-scale-up-center" : "animate-scale-out-center");
    setMeditationAnim(meditation ? "animate-scale-up-center" : "animate-scale-out-center");
    setRelaxationAnim(relaxation ? "animate-scale-up-center" : "animate-scale-out-center");
  }, [plannerToggles, exercise, meditation, relaxation]);

  useEffect(() => {
    if (!parentElem.current) return;
    const elems = Array.from(parentElem.current.children) as HTMLElement[];
    const visibleElems = elems.filter(e => e.getAttribute('data-valid') === 'true');

    if (visibleElems.length === 1) {
      visibleElems[0].style.justifyContent = "flex-start";
    } else if (visibleElems.length === 2) {
      visibleElems[0].style.justifyContent = "flex-start";
      visibleElems[1].style.justifyContent = "flex-end";
    } else if (visibleElems.length === 3) {
      visibleElems[0].style.justifyContent = "flex-start";
      visibleElems[1].style.justifyContent = "center";
      visibleElems[2].style.justifyContent = "flex-end";
    }
  }, [exercise, meditation, relaxation, parentElem]);

  const isMeals =
    plannerToggles?.breakfast?.value ||
    plannerToggles?.lunch?.value ||
    plannerToggles?.dinner?.value;

  return (
    <div
      ref={parentElem}
      id="exerciseSection"
      className="ml-[51px] pt-[18px] mb-[54px] flex items-center w-[603px] pl-5 justify-center box-border max-md:!ml-0 max-md:!w-full max-md:!pl-0 max-md:!justify-center"
      style={!plannerToggles?.water?.value && !isMeals ? { marginTop: "36px" } : {}}
    >
      {exercise && (
        <div
          className={`section-name relative gap-x-[13px] flex items-center w-1/3 gap-[15px] ${exerciseAnim} max-md:!justify-center max-md:w-full`}
          data-valid="true"
          onMouseEnter={() => setExerciseHovered(true)}
          onMouseLeave={() => setExerciseHovered(false)}
        >
          <label htmlFor="exercise" className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="exercise"
              id="exercise"
              checked={exerciseValue}
              onChange={handleExerciseChange}
              className="!absolute !opacity-0 !w-0 !h-0 !pointer-events-none !invisible !m-0 !p-0"
            />
            <span
              className={`flex justify-center items-center w-6 h-6 rounded-full transition-all duration-200 flex-shrink-0
    ${exerciseValue
                  ? 'border-none bg-transparent'
                  : 'border-2 border-[#2a3a50] bg-white'
                }`}
            >
              {exerciseValue && (
                <img
                  src={checkMark}
                  alt="checkmark"
                  className="w-5 h-5"
                />
              )}
            </span>
            <span className="tracking-[1px]" style={{ color: selectedTheme.text, display: "flex", alignItems: "center" }}>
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
              className={`question-icon-btn max-md:hidden ${exerciseInfoOpen ? 'active-icon' : ''}`}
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
          className={`section-name relative flex items-center gap-x-[13px] w-1/3 gap-[15px] ${meditationAnim} max-md:!justify-center max-md:w-full`}
          data-valid="true"
          onMouseEnter={() => setMeditationHovered(true)}
          onMouseLeave={() => setMeditationHovered(false)}
        >
          <label htmlFor="meditation" className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="meditation"
              id="meditation"
              checked={meditationValue}
              onChange={handleMeditationChange}
              className="!absolute !opacity-0 !w-0 !h-0 !pointer-events-none !invisible !m-0 !p-0"
            />
            <span
              className={`flex justify-center items-center w-6 h-6 rounded-full transition-all duration-200 flex-shrink-0
    ${meditationValue
                  ? 'border-none bg-transparent'
                  : 'border-2 border-[#2a3a50] bg-white'
                }`}
            >
              {meditationValue && (
                <img
                  src={checkMark}
                  alt="checkmark"
                  className="w-5 h-5"
                />
              )}
            </span>
            <span className="tracking-[1px]" style={{ color: selectedTheme.text, display: "flex", alignItems: "center" }}>
              MEDITATION
              {meditationHovered}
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
              className={`question-icon-btn max-md:hidden ${meditationInfoOpen ? 'active-icon' : ''}`}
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
          className={`section-name relative flex items-center gap-x-[13px] w-1/3 gap-[15px] ${relaxationAnim} max-md:!justify-center max-md:w-full`}
          data-valid="true"
          onMouseEnter={() => setRelaxationHovered(true)}
          onMouseLeave={() => setRelaxationHovered(false)}
        >
          <label htmlFor="relaxation" className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="relaxation"
              id="relaxation"
              checked={relaxationValue}
              onChange={handleRelaxationChange}
              className="!absolute !opacity-0 !w-0 !h-0 !pointer-events-none !invisible !m-0 !p-0"
            />
            <span
              className={`flex justify-center items-center w-6 h-6 rounded-full transition-all duration-200 flex-shrink-0
    ${relaxationValue
                  ? 'border-none bg-transparent'
                  : 'border-2 border-[#2a3a50] bg-white'
                }`}
            >
              {relaxationValue && (
                <img
                  src={checkMark}
                  alt="checkmark"
                  className="w-5 h-5"
                />
              )}
            </span>
            <span className="tracking-[1px]" style={{ color: selectedTheme.text, display: "flex", alignItems: "center" }}>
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
              className={`question-icon-btn max-md:hidden ${relaxationInfoOpen ? 'active-icon' : ''}`}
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
