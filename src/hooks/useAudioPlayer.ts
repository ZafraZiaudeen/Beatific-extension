import { useRef, useEffect } from "react";

interface UseAudioPlayerProps {
    volume: number;
    masterVolume: number;
}

export const useAudioPlayer = ({ volume, masterVolume }: UseAudioPlayerProps) => {
    const audioRef = useRef<HTMLAudioElement>(null);

    const calculateActualVolume = (individualVolume: number, master: number): number => {
        return (individualVolume / 100) * (master / 100);
    };

    useEffect(() => {
        if (!audioRef.current) return;

        const actualVolume = calculateActualVolume(volume, masterVolume);
        audioRef.current.volume = actualVolume;

        if (actualVolume > 0) {
            audioRef.current.play().catch(() => {
                // Silently handle autoplay restrictions
            });
        } else {
            audioRef.current.pause();
        }
    }, [volume, masterVolume]);

    return { audioRef };
};
