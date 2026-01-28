export interface User {
  id: string;
  _id?: string;
  email: string;
  name?: string;
  token?: string;
  emailVerified?: boolean;
  points?: number;
  miscs?: {
    firstTime?: boolean;
    [key: string]: unknown;
  };
}

export interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  confirmCode: string;
  password: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}

export interface ApiError {
  message: string;
  status?: number;
}

export interface UpdateProfileCredentials {
  name?: string;
  dateOfBirth?: {
    day: string;
    month: string;
    year: string;
  };
}

export interface UpdatePasswordCredentials {
  currentPassword: string;
  newPassword: string;
}

export interface SettingsPreferences {
  quoteOrBible?: string;
  displayQuestion?: boolean;
  displayWeather?: boolean;
  displayTime?: boolean;
  displayCalories?: boolean;
  twentyFourHours?: boolean;
  gamification?: boolean;
  plannerCover?: boolean;
  coverColor?: string;
  springIndex?: number;
  plannerToggles?: Record<string, { text: string; value: boolean }>;
}

export interface UpdateProfileResponse {
  user: User;
  message: string;
}

export interface UpdatePasswordResponse {
  message: string;
}

export interface DailyQuestionResponse {
  id?: string;
  question: string;
  date?: string;
  category?: string;
}

export interface DailyAnswerData {
  answer: string;
  questionId?: string;
  date?: string;
}

export interface PlannerTodo {
  _id: string;
  text: string;
  checked: boolean;
}

export interface PlannerMeal {
  meal: string;
  calories: string;
}

export interface PlannerSleep {
  hours: string;
  mood: string;
  sleepStart?: string;
  sleepEnd?: string;
}

export interface PlannerDailyQuestion {
  question: string;
  answer: string;
}

export interface PlannerMeals {
  breakfast: PlannerMeal[];
  lunch: PlannerMeal[];
  dinner: PlannerMeal[];
}

export interface PlannerData {
  [key: string]: unknown;
  _id?: string;
  user?: string;
  date: string;
  mainThreeTodo: PlannerTodo[];
  dailyToDo: PlannerTodo[];
  excitedAbout: string;
  sleep: PlannerSleep;
  dreamsJournal: string;
  breakfast: PlannerMeal[];
  lunch: PlannerMeal[];
  dinner: PlannerMeal[];
  waterLevel: number;
  exercise: boolean;
  meditation: boolean;
  relaxation: boolean;
  happyScale: number;
  happyMoment: string;
  gratefulFor: string;
  dailyQuestion: PlannerDailyQuestion;
  updatedAt?: string;
  createdAt?: string;
}

export interface PlannerToggles {
  [key: string]: { value: boolean } | undefined;
  excitedAbout: { value: boolean };
  sleep: { value: boolean };
  sleepMood: { value: boolean };
  dreamsJournal: { value: boolean };
  mainThreeTodo: { value: boolean };
  dailyTodo: { value: boolean };
  breakfast: { value: boolean };
  lunch: { value: boolean };
  dinner: { value: boolean };
  water: { value: boolean };
  exercise: { value: boolean };
  meditaion: { value: boolean };
  relaxation: { value: boolean };
  todayHappyScale: { value: boolean };
  todayHappyMoment: { value: boolean };
  todayQuestion: { value: boolean };
  tonightGrateful: { value: boolean };
}

export interface PlannerState {
  planData: PlannerData;
  plannerToggles: PlannerToggles;
  selectedTheme: string;
  currentDate: {
    day: number;
    month: string;
    year: number;
  };
  isToday: boolean;
  loading: boolean;
  saving: boolean;
  error: string | null;
  lastSyncDate: string | null;
}

export interface PlannerResponse {
  planner: PlannerData;
  message?: string;
}

export interface SavePlannerRequest {
  date: string;
  planData: Partial<PlannerData>;
}

export interface GamificationDailyProgress {
  plannerFieldsFilled: number;
  dailyQuestionAnswered: boolean;
}

export interface GamificationData {
  points: number;
  level: number;
  streak: number;
  lastActivityDate: string | null;
  dailyProgress: GamificationDailyProgress;
}

export interface GamificationResponse {
  gamification: GamificationData;
  message?: string;
}

export interface GamificationState {
  points: number;
  level: number;
  streak: number;
  progress: number;
  lastActivityDate: string | null;
  dailyProgress: GamificationDailyProgress;
  loading: boolean;
  syncing: boolean;
  error: string | null;
  lastSyncDate: string | null;
}
