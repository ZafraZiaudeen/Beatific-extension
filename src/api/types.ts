export interface User {
  id: string;
  email: string;
  name?: string;
  token?: string;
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
  autoPushToTomorrow?: boolean;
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
