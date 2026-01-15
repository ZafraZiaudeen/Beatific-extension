import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { DEFAULT_VOLUMES, STORAGE_KEYS } from "@/constants/relaxSoundsConstants";

interface RelaxSoundsState {
    popupOpen: boolean;
    volumes: {
        thunder: number;
        rain: number;
        birds: number;
        forest: number;
        master: number;
    };
}

const initialState: RelaxSoundsState = {
    popupOpen: false,
    volumes: {
        thunder: DEFAULT_VOLUMES.THUNDER,
        rain: DEFAULT_VOLUMES.RAIN,
        birds: DEFAULT_VOLUMES.BIRDS,
        forest: DEFAULT_VOLUMES.TREES,
        master: DEFAULT_VOLUMES.MASTER,
    },
};

const relaxSoundsSlice = createSlice({
    name: "relaxSounds",
    initialState,
    reducers: {
        togglePopup: (state) => {
            state.popupOpen = !state.popupOpen;
        },
        setPopupOpen: (state, action: PayloadAction<boolean>) => {
            state.popupOpen = action.payload;
        },
        setThunderVolume: (state, action: PayloadAction<number>) => {
            state.volumes.thunder = action.payload;
            localStorage.setItem(STORAGE_KEYS.THUNDER, action.payload.toString());
        },
        setRainVolume: (state, action: PayloadAction<number>) => {
            state.volumes.rain = action.payload;
            localStorage.setItem(STORAGE_KEYS.RAIN, action.payload.toString());
        },
        setBirdsVolume: (state, action: PayloadAction<number>) => {
            state.volumes.birds = action.payload;
            localStorage.setItem(STORAGE_KEYS.BIRDS, action.payload.toString());
        },
        setForestVolume: (state, action: PayloadAction<number>) => {
            state.volumes.forest = action.payload;
            localStorage.setItem(STORAGE_KEYS.TREES, action.payload.toString());
        },
        setMasterVolume: (state, action: PayloadAction<number>) => {
            state.volumes.master = action.payload;
            localStorage.setItem(STORAGE_KEYS.MASTER_VOLUME, action.payload.toString());
        },
        initializeVolumes: (state) => {
            // Load volumes from localStorage
            const savedThunder = localStorage.getItem(STORAGE_KEYS.THUNDER);
            const savedRain = localStorage.getItem(STORAGE_KEYS.RAIN);
            const savedBirds = localStorage.getItem(STORAGE_KEYS.BIRDS);
            const savedForest = localStorage.getItem(STORAGE_KEYS.TREES);
            const savedMaster = localStorage.getItem(STORAGE_KEYS.MASTER_VOLUME);

            state.volumes.thunder = savedThunder ? Number(savedThunder) : DEFAULT_VOLUMES.THUNDER;
            state.volumes.rain = savedRain ? Number(savedRain) : DEFAULT_VOLUMES.RAIN;
            state.volumes.birds = savedBirds ? Number(savedBirds) : DEFAULT_VOLUMES.BIRDS;
            state.volumes.forest = savedForest ? Number(savedForest) : DEFAULT_VOLUMES.TREES;
            state.volumes.master = savedMaster ? Number(savedMaster) : DEFAULT_VOLUMES.MASTER;
        },
        muteAll: (state) => {
            state.volumes.master = 0;
            localStorage.setItem(STORAGE_KEYS.MASTER_VOLUME, "0");
        },
        volumeUpAll: (state) => {
            const newVolume = Math.min(state.volumes.master + 20, 99);
            state.volumes.master = newVolume;
            localStorage.setItem(STORAGE_KEYS.MASTER_VOLUME, newVolume.toString());
        },
    },
});

export const {
    togglePopup,
    setPopupOpen,
    setThunderVolume,
    setRainVolume,
    setBirdsVolume,
    setForestVolume,
    setMasterVolume,
    initializeVolumes,
    muteAll,
    volumeUpAll,
} = relaxSoundsSlice.actions;

export default relaxSoundsSlice.reducer;
