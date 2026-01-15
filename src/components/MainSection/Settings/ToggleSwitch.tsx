import React from "react";

interface ToggleSwitchProps {
  checked: boolean;
  onChange: () => void;
  name: string;
  id: string;
  dotColor: "pink" | "yellow" | "lightBlue" | "blue" | "green";
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  checked,
  onChange,
  name,
  id,
  dotColor,
}) => {
  const dotColorClass = {
    pink: "bg-[#e765ff]",
    yellow: "bg-[#ffd93b]",
    lightBlue: "bg-[#65d6ff]",
    blue: "bg-[#588fe9]",
    green: "bg-[#34eb7a]",
  }[dotColor];

  return (
    <div className="flex items-center justify-between w-full py-2.5 px-[30px] text-sm">
      <div className="flex items-center gap-[12.84px] mr-5 w-[200px]">
        <div className={`h-[7px] w-[7px] rounded-full ${dotColorClass}`}></div>
        <p>{name}</p>
      </div>
      <div className="flex">
        <input
          type="checkbox"
          id={id}
          className="hidden"
          onChange={onChange}
          checked={checked}
        />
        <label
          htmlFor={id}
          className={`relative inline-block w-[78px] h-[28px] rounded-[20px] cursor-pointer transition-all ${
            checked
              ? "bg-[#ffefef] border border-[#ffbfbf]"
              : "bg-[#f4f4f4] border border-[#e5e5e5]"
          }`}
        >
          <span
            className={`absolute w-[18px] h-[18px] rounded-full top-[4px] transition-all ${
              checked
                ? "left-[54px] bg-[#e765ff]"
                : "left-[4px] bg-black/15"
            }`}
          ></span>
        </label>
      </div>
    </div>
  );
};

export default ToggleSwitch;