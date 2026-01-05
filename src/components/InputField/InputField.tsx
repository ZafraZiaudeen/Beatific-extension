import { useState } from "react";
import eyeOpen from "../../assets/images/eyeOpen.svg";
import eyeClosed from "../../assets/images/eyeClosed.svg";

interface InputFieldProps {
  type: string;
  icon: string;
  iconAlt: string;
  iconClassName?: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  name: string;
  id: string;
}

const InputField: React.FC<InputFieldProps> = ({
  type,
  icon,
  iconAlt,
  iconClassName = "w-[15.16px] h-[11.38px]",
  placeholder,
  value,
  onChange,
  name,
  id,
}) => {
  const [passwordVisible, setPasswordVisible] = useState(false);

  const handlePasswordToggle = () => {
    setPasswordVisible(!passwordVisible);
  };

  const inputType = type === "password" && passwordVisible ? "text" : type;

  return (
    <div className="relative max-md:w-full isolate">
      <div className="border-2 border-transparent rounded-full p-0.5 transition-colors duration-300 relative z-10">
        <div className="gradient-border p-0.5 flex justify-center items-center rounded-full">
          <div className="w-[315px] h-[49px] border border-white bg-white rounded-full text-lg flex items-center relative max-md:w-full overflow-hidden">
            <span className="w-[50px] bg-gray-100 pl-2.5 pr-2.5 h-full rounded-l-full flex justify-center items-center min-w-[50px] max-md:min-w-[50px]">
              <img src={icon} className={iconClassName} alt={iconAlt} />
            </span>
            <input
              className="border-none h-full ml-3 text-lg outline-none bg-white flex-1 px-0 max-md:ml-0 max-md:pl-3 overflow-hidden text-ellipsis whitespace-nowrap pr-3"
              type={inputType}
              name={name}
              id={id}
              placeholder={placeholder}
              onChange={(e) => onChange(e.target.value)}
              value={value}
              autoComplete={type === "email" ? "email" : type === "password" ? "current-password" : "off"}
              style={{ backgroundColor: 'white' }}
            />

            {type === "password" && (
              <span
                className="flex justify-center items-center h-full cursor-pointer ml-2.5 mr-3 max-md:ml-0 max-md:pr-3"
                onClick={handlePasswordToggle}
              >
                {passwordVisible ? (
                  <img src={eyeOpen} className="w-[30px] h-[22px] cursor-pointer" alt="eye open" />
                ) : (
                  <img src={eyeClosed} className="w-[30px] h-[22px] cursor-pointer" alt="eye closed" />
                )}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InputField;