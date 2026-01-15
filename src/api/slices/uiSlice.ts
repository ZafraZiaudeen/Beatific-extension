import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Types for popup states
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
}

interface UIState {
  learnerPopup: LearnerPopupState;
  labelPopup: LabelPopupState;
  featuresPopup: FeaturesPopupState;
  planner: PlannerState;
  chatVisible: boolean;
  farmOpen: boolean;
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
  },
  chatVisible: false,
  farmOpen: false,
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
} = uiSlice.actions;

export default uiSlice.reducer;
