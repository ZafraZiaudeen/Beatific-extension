import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/api/hooks";
import {
    setThunderVolume,
    setRainVolume,
    setBirdsVolume,
    setForestVolume,
    setMasterVolume,
    initializeVolumes,
    muteAll,
    volumeUpAll,
    togglePopup,
    setPopupOpen,
} from "@/api/slices/relaxSoundsSlice";
import { SOUND_TYPES } from "@/constants/relaxSoundsConstants";
import type { SoundType } from "@/constants/relaxSoundsConstants";

export const useRelaxSounds = () => {
    const dispatch = useAppDispatch();
    const { volumes } = useAppSelector((state) => state.relaxSounds);

    // Initialize volumes from localStorage on mount
    useEffect(() => {
        dispatch(initializeVolumes());
    }, [dispatch]);

    const adjustVolume = (type: SoundType, volume: number) => {
        switch (type) {
            case SOUND_TYPES.THUNDER:
                dispatch(setThunderVolume(volume));
                break;
            case SOUND_TYPES.RAIN:
                dispatch(setRainVolume(volume));
                break;
            case SOUND_TYPES.BIRDS:
                dispatch(setBirdsVolume(volume));
                break;
            case SOUND_TYPES.TREES:
                dispatch(setForestVolume(volume));
                break;
            case SOUND_TYPES.ALL:
                dispatch(setMasterVolume(volume));
                break;
            default:
                break;
        }
    };

    const handleMuteAll = () => {
        dispatch(muteAll());
    };

    const handleVolumeUpAll = () => {
        dispatch(volumeUpAll());
    };

    return {
        volumes,
        adjustVolume,
        handleMuteAll,
        handleVolumeUpAll,
    };
};
