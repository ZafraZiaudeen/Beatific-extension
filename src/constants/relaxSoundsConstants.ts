// Sound types enum
export const SOUND_TYPES = {
    THUNDER: "THUNDER",
    RAIN: "RAIN",
    BIRDS: "BIRDS",
    TREES: "TREES",
    ALL: "ALL",
} as const;

export type SoundType = typeof SOUND_TYPES[keyof typeof SOUND_TYPES];

// Audio source URLs
export const AUDIO_SOURCES = {
    THUNDER: "https://beatific-relaxing-sounds.s3.amazonaws.com/thunder2.mp3",
    RAIN: "https://beatific-relaxing-sounds.s3.amazonaws.com/rain.mp3",
    BIRDS: "https://beatific-relaxing-sounds.s3.amazonaws.com/birds.mp3",
    TREES: "https://beatific-relaxing-sounds.s3.amazonaws.com/wind.mp3",
} as const;

// Color schemes for each sound
export const SOUND_COLORS = {
    THUNDER: "#BA21FF",
    RAIN: "#FA3CE9",
    BIRDS: "#429A1B",
    TREES: "#49CEFF",
    MASTER: "#FF8900",
} as const;

// Default volume values
export const DEFAULT_VOLUMES = {
    THUNDER: 0,
    RAIN: 0,
    BIRDS: 0,
    TREES: 0,
    MASTER: 50,
} as const;

// LocalStorage keys
export const STORAGE_KEYS = {
    THUNDER: "THUNDER",
    RAIN: "RAIN",
    BIRDS: "BIRDS",
    TREES: "TREES",
    MASTER_VOLUME: "MASTER_VOLUME",
} as const;

// Sound configuration
export interface SoundConfig {
    type: SoundType;
    label: string;
    color: string;
    audioSource: string;
    storageKey: string;
}

export const SOUND_CONFIGS: SoundConfig[] = [
    {
        type: SOUND_TYPES.THUNDER,
        label: "Thunder",
        color: SOUND_COLORS.THUNDER,
        audioSource: AUDIO_SOURCES.THUNDER,
        storageKey: STORAGE_KEYS.THUNDER,
    },
    {
        type: SOUND_TYPES.RAIN,
        label: "Rain",
        color: SOUND_COLORS.RAIN,
        audioSource: AUDIO_SOURCES.RAIN,
        storageKey: STORAGE_KEYS.RAIN,
    },
    {
        type: SOUND_TYPES.BIRDS,
        label: "Birds",
        color: SOUND_COLORS.BIRDS,
        audioSource: AUDIO_SOURCES.BIRDS,
        storageKey: STORAGE_KEYS.BIRDS,
    },
    {
        type: SOUND_TYPES.TREES,
        label: "Forest",
        color: SOUND_COLORS.TREES,
        audioSource: AUDIO_SOURCES.TREES,
        storageKey: STORAGE_KEYS.TREES,
    },
];
