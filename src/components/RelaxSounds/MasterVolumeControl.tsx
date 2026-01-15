import React from "react";
import VolumeSlider from "./VolumeSlider";
import muteIcon from "@/assets/images/volDown.png";
import volUpIcon from "@/assets/images/volUp.png";
import { SOUND_COLORS } from "@/constants/relaxSoundsConstants";

interface MasterVolumeControlProps {
    value: number;
    onChange: (value: number) => void;
    onMute: () => void;
    onVolumeUp: () => void;
}

const MasterVolumeControl: React.FC<MasterVolumeControlProps> = ({
    value,
    onChange,
    onMute,
    onVolumeUp,
}) => {
    return (
        <div className="h-[75px] bg-[#fff4f4] mt-[25px] flex justify-center items-center">
            <div className="w-[304px] h-[32px] border border-[#e3e3e3] rounded-[90px] bg-white flex justify-between items-center px-6">
                <button
                    onClick={onMute}
                    className="border-none outline-none flex items-center justify-center"
                >
                    <img src={muteIcon} alt="mute" className="w-5" />
                </button>

                <VolumeSlider
                    value={value}
                    color={SOUND_COLORS.MASTER}
                    onChange={onChange}
                    ariaLabel="Master Volume"
                    max={99}
                />

                <button
                    onClick={onVolumeUp}
                    className="border-none outline-none flex items-center justify-center"
                >
                    <img src={volUpIcon} alt="volume up" className="w-5" />
                </button>
            </div>
        </div>
    );
};

export default MasterVolumeControl;
