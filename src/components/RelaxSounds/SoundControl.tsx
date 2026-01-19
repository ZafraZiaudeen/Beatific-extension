import React from "react";
import VolumeSlider from "./VolumeSlider";

interface SoundControlProps {
    icon: string;
    label: string;
    value: number;
    color: string;
    onChange: (value: number) => void;
}

const SoundControl: React.FC<SoundControlProps> = ({
    icon,
    label,
    value,
    color,
    onChange,
}) => {
    return (
        <div className="flex w-full px-[26px] items-center justify-between gap-[22px]">
            <div className="min-w-[38px]">
                <img src={icon} alt={label.toLowerCase()} className="w-full h-auto" />
            </div>
            <span className="text-black text-[10px] opacity-25 tracking-normal font-[Varela Round] min-w-[41px] text-left">
                {label}
            </span>
            <div className="w-[184px] h-[39px] rounded-[90px] bg-[#f4f4f4] flex items-center justify-center">
                <VolumeSlider
                    value={value}
                    color={color}
                    onChange={onChange}
                    ariaLabel={`${label} Volume`}
                />
            </div>
        </div>
    );
};

export default SoundControl;
