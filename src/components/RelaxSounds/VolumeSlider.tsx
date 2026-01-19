import React from "react";
import Slider, { SliderThumb } from "@mui/material/Slider";

interface ThumbComponentProps {
    children?: React.ReactNode;
    ownerState?: {
        sx?: {
            "& .MuiSlider-bar"?: {
                backgroundColor?: string;
            };
        };
    };
    [key: string]: any;
}

const ThumbComponent = (props: ThumbComponentProps) => {
    const { children, ...other } = props;
    const backgroundColor =
        props?.ownerState?.sx?.["& .MuiSlider-bar"]?.backgroundColor || "#fff";

    return (
        <SliderThumb {...other}>
            {children}
            <div
                style={{
                    width: "1px",
                    height: "9px",
                    backgroundColor: backgroundColor,
                    opacity: 0.5,
                }}
            />
            <div
                style={{
                    width: "1px",
                    height: "9px",
                    backgroundColor: backgroundColor,
                    opacity: 0.5,
                }}
            />
            <div
                style={{
                    width: "1px",
                    height: "9px",
                    backgroundColor: backgroundColor,
                    opacity: 0.5,
                }}
            />
        </SliderThumb>
    );
};

interface VolumeSliderProps {
    value: number;
    color: string;
    onChange: (value: number) => void;
    ariaLabel: string;
    max?: number;
}

const VolumeSlider: React.FC<VolumeSliderProps> = ({
    value,
    color,
    onChange,
    ariaLabel,
    max = 100,
}) => {
    return (
        <Slider
            slots={{ thumb: ThumbComponent }}
            aria-label={ariaLabel}
            value={value}
            max={max}
            sx={{
                width: "152px",
                color: color,
                "& .MuiSlider-track": {
                    border: "none",
                    height: "2px",
                },
                "& .MuiSlider-bar": {
                    backgroundColor: color,
                },
                "& .MuiSlider-thumb": {
                    width: "19px",
                    height: "19px",
                    borderRadius: "50%",
                    border: `1px solid ${color}`,
                    outline: "none",
                    cursor: "pointer",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    columnGap: "2px",
                    "&:hover": {
                        boxShadow: "0 0 0 8px #0000001A",
                    },
                },
                "& .MuiSlider-rail": {
                    border: "none",
                    opacity: "1",
                    height: "2px",
                    backgroundColor: "#707070",
                    borderRadius: "10px",
                },
            }}
            onChange={(_, value) => onChange(value as number)}
        />
    );
};

export default VolumeSlider;
