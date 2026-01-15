import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface LearnerPopupState {
  visible: boolean;
  popupVisible: boolean;
  text: string | null;
  title: string | null;
  section: string | null;
  top: number | null;
  left: number | null;
  right: number | null;
  bottom: number | null;
  bottomArrowHead: boolean;
}

export interface LabelPopupState {
  visible: boolean;
  label: string | null;
  left: number | null;
  top: number | null;
  bottom: number | null;
  right: number | null;
  rightArrowHead: boolean;
  upsideDown: boolean;
}

export interface FeaturesPopupState {
  visible: boolean;
  step: number;
}

export interface PlannerState {
  visible: boolean;
  animation: boolean;
}

export interface SettingsUIState {
  visible: boolean;
  animation: boolean;
}

export interface RelaxSoundsUIState {
  visible: boolean;
}

interface UIState {
  learnerPopup: LearnerPopupState;
  labelPopup: LabelPopupState;
  featuresPopup: FeaturesPopupState;
  planner: PlannerState;
  settings: SettingsUIState;
  relaxSounds: RelaxSoundsUIState;
  chatVisible: boolean;
  farmOpen: boolean;
  faded: boolean;
  errorMessage: string | null;
}

const initialState: UIState = {
  learnerPopup: {
    visible: false,
    popupVisible: false,
    text: null,
    title: null,
    section: null,
    top: null,
    left: null,
    right: null,
    bottom: null,
    bottomArrowHead: false,
  },
  labelPopup: {
    visible: false,
    label: null,
    left: null,
    top: null,
    bottom: null,
    right: null,
    rightArrowHead: false,
    upsideDown: false,
  },
  featuresPopup: {
    visible: false,
    step: 0,
  },
  planner: {
    visible: false,
    animation: false,
  },
  settings: {
    visible: false,
    animation: false,
  },
  relaxSounds: {
    visible: false,
  },
  chatVisible: false,
  farmOpen: false,
  faded: false,
  errorMessage: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    updateLearnerPopup: (state, action: PayloadAction<Partial<LearnerPopupState>>) => {
      state.learnerPopup = { ...state.learnerPopup, ...action.payload };
    },
    updateLabelPopup: (state, action: PayloadAction<Partial<LabelPopupState>>) => {
      state.labelPopup = { ...state.labelPopup, ...action.payload };
    },
    updateFeaturesPopup: (state, action: PayloadAction<Partial<FeaturesPopupState>>) => {
      state.featuresPopup = { ...state.featuresPopup, ...action.payload };
    },
    updatePlanner: (state, action: PayloadAction<Partial<PlannerState>>) => {
      state.planner = { ...state.planner, ...action.payload };
    },
    setChatVisible: (state, action: PayloadAction<boolean>) => {
      state.chatVisible = action.payload;
    },
    setFarmOpen: (state, action: PayloadAction<boolean>) => {
      state.farmOpen = action.payload;
    },
    updateErrorMessage: (state, action: PayloadAction<{ message: string | null }>) => {
      state.errorMessage = action.payload.message;
    },
    resetPopups: (state) => {
      state.learnerPopup = initialState.learnerPopup;
      state.labelPopup = initialState.labelPopup;
      state.featuresPopup = initialState.featuresPopup;
    },
    updateSettings: (state, action: PayloadAction<Partial<SettingsUIState>>) => {
      state.settings = { ...state.settings, ...action.payload };
    },
    updateRelaxSounds: (state, action: PayloadAction<Partial<RelaxSoundsUIState>>) => {
      state.relaxSounds = { ...state.relaxSounds, ...action.payload };
    },
    setFaded: (state, action: PayloadAction<boolean>) => {
      state.faded = action.payload;
    },
    toggleSettingsVisible: (state) => {
      if (state.settings.visible) {
        state.settings.animation = false;
      } else {
        state.chatVisible = false;
        state.relaxSounds.visible = false;
        state.settings.animation = true;
        state.settings.visible = true;
      }
    },
    closeSettings: (state) => {
      state.settings.visible = false;
      state.settings.animation = false;
    },
    togglePlannerVisible: (state) => {
      if (state.planner.visible) {
        state.planner.animation = false;
      } else {
        state.planner.animation = true;
        state.planner.visible = true;
      }
    },
    closePlanner: (state) => {
      state.planner.visible = false;
      state.planner.animation = false;
    },
    toggleChatVisible: (state) => {
      if (state.chatVisible) {
        state.chatVisible = false;
      } else {
        state.relaxSounds.visible = false;
        if (state.settings.visible) {
          state.settings.animation = false;
        }
        state.chatVisible = true;
      }
    },
    toggleRelaxSoundsVisible: (state) => {
      if (state.relaxSounds.visible) {
        state.relaxSounds.visible = false;
      } else {
        state.chatVisible = false;
        if (state.settings.visible) {
          state.settings.animation = false;
        }
        state.relaxSounds.visible = true;
      }
    },
  },
});

export const {
  updateLearnerPopup,
  updateLabelPopup,
  updateFeaturesPopup,
  updatePlanner,
  setChatVisible,
  setFarmOpen,
  updateErrorMessage,
  resetPopups,
  updateSettings,
  updateRelaxSounds,
  setFaded,
  toggleSettingsVisible,
  closeSettings,
  togglePlannerVisible,
  closePlanner,
  toggleChatVisible,
  toggleRelaxSoundsVisible,
} = uiSlice.actions;

export default uiSlice.reducer;
