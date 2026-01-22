import { convert } from "html-to-text";
const noTextRegex = /^\s*$/;

const totalScores = {
  excitedAbout: 1,
  sleep: 2,
  sleepMood: 1,
  mainThreeTodo: 6,
  dailyTodo: 3,
  meals: 3,
  water: 2,
  meditaion: 2,
  relaxation: 2,
  exercise: 3,
  todayHappyScale: 1,
  todayHappyMoment: 1,
  todayQuestion: 1,
  mainThreeFull: 2,
};

const getPlannerEnabled = () => {
  const storageResult = localStorage.getItem("plannerToggles");
  const parsed = JSON.parse(storageResult);

  if (!parsed) return [];

  const filtered = Object.keys(parsed).filter((item) => item !== "calories");
  const enabled = filtered.filter((item) => parsed[item]?.value);

  return enabled;
};

const getMainTodoPoints = (data) => {
  let points = 0;
  data.forEach((todo) => {
    if (!noTextRegex.test(todo?.text?.trim())) points += 1;
    if (todo?.checked) points += 1;
  });
  const isEmpty = data.find((todo) => noTextRegex.test(todo?.text?.trim()) || !todo.checked);
  if (!isEmpty) points += 2;
  return points;
};

const getTodoPoints = (data) => {
  let points = 0;
  data.forEach((todo) => {
    if (!noTextRegex.test(todo?.text?.trim())) points += 0.5;
    if (todo?.checked) points += 0.5;
  });
  return points;
};

const getMealsPoints = (data, enabled) => {
  let points = 0;
  if (!data) return 0;
  Object?.keys(data)?.forEach((key) => {
    if (!enabled.includes(key)) return;
    data[key]?.forEach((item) => {
      if (!noTextRegex.test(item?.meal?.trim())) points += 1;
    });
  });
  return points;
};

const getPoints = (data) => {
  if (!data) return 0;
  if (!data.mainThreeTodo) return 0;
  const enabled = getPlannerEnabled();
  let enabledPoints = 0;

  enabled.forEach((item) => {
    if (totalScores[item]) enabledPoints += totalScores[item];
    // console.log(item, totalScores[item])
  });
  // console.log(enabledPoints)

  // Prevent division by zero
  if (enabledPoints === 0) return 0;
  const multiplier = 30 / enabledPoints;

  const todoPoints = enabled.includes("mainThreeTodo") ? getMainTodoPoints(data.mainThreeTodo) : 0;
  const dailyTodoPoints = getTodoPoints(data.dailyToDo);
  const mealsPoints = getMealsPoints(data.meals, enabled);
  const sleepHoursPoints = enabled.includes("sleep") ? (data.sleep?.hours ? 2 : 0) : 0;
  const sleepMoodPoints = enabled.includes("sleepMood") ? (data.sleep?.mood ? 1 : 0) : 0;
  const excitedAboutPoints = enabled.includes("excitedAbout")
    ? !noTextRegex.test(convert(data?.excitedAbout?.trim() || ""))
      ? 1
      : 0
    : 0;
  const waterPoints = enabled.includes("water")
    ? data.water
      ? data.water > 0
        ? (2 / 8) * data.water
        : 0
      : 0
    : 0;
  const meditationPoints = enabled.includes("meditaion") ? (data.meditation ? 2 : 0) : 0;
  const relaxationPoints = enabled.includes("relaxation") ? (data.relaxation ? 2 : 0) : 0;
  const exercisePoints = enabled.includes("exercise") ? (data.exercise ? 3 : 0) : 0;
  const happyScalePoints = enabled.includes("todayHappyScale")
    ? data.happyScale
      ? data.happyScale > 0
        ? 1
        : 0
      : 0
    : 0;
  const happyMomentPoints = enabled.includes("todayHappyMoment")
    ? !noTextRegex.test(convert(data.happyMoment?.trim() || ""))
      ? 1
      : 0
    : 0;
  const dailyQuestionPoints = enabled.includes("todayQuestion")
    ? !noTextRegex.test(convert(data?.dailyQuestion?.answer?.trim() || ""))
      ? 1
      : 0
    : 0;

  const totalPoints =
    todoPoints +
    dailyTodoPoints +
    mealsPoints +
    sleepHoursPoints +
    sleepMoodPoints +
    excitedAboutPoints +
    waterPoints +
    meditationPoints +
    relaxationPoints +
    exercisePoints +
    happyScalePoints +
    happyMomentPoints +
    dailyQuestionPoints;

  // Ensure we have valid numbers before calculation
  const finalPoints = totalPoints * multiplier;
  if (isNaN(finalPoints) || !isFinite(finalPoints)) {
    console.warn("getPoints: Invalid calculation result", {
      totalPoints,
      multiplier,
      enabledPoints,
      enabled,
    });
    return 0;
  }

  return Math.round(finalPoints);
};

export default getPoints;
