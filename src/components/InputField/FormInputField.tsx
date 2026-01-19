import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/api/hooks";
import { setFieldValue } from "@/slices/formSlice";
import eyeOpen from "../../assets/images/eyeOpen.svg";
import eyeClosed from "../../assets/images/eyeClosed.svg";

interface FormInputFieldProps {
    form: string;
    name: string;
    type?: string;
    icon: string;
    iconAlt: string;
    iconClassName?: string;
    placeholder: string;
    validate?: (value: string) => string | undefined;
    id?: string;
    autoComplete?: string;
}

const FormInputField: React.FC<FormInputFieldProps> = ({
    form,
    name,
    type = "text",
    icon,
    iconAlt,
    iconClassName = "w-[15.16px] h-[11.38px]",
    placeholder,
    id,
    autoComplete,
}) => {
    const dispatch = useAppDispatch();
    const storedValue = useAppSelector((state) => state.form.forms[form]?.[name]);
    const value = typeof storedValue === 'string' ? storedValue : '';

    const [passwordVisible, setPasswordVisible] = useState(false);

    const handlePasswordToggle = () => {
        setPasswordVisible(!passwordVisible);
    };

    const handleChange = (newValue: string) => {
        dispatch(setFieldValue({ form, name, value: newValue }));
        // Don't validate while typing - only on form submit
    };

    const inputType = type === "password" && passwordVisible ? "text" : type;

    return (
        <div className="relative max-md:w-full isolate">
            <div className="w-[315px] h-[49px] border-2 border-gray-300 bg-white rounded-full text-lg flex items-center relative max-md:w-full overflow-hidden">
                <span className="w-[50px] bg-gray-100 pl-2.5 pr-2.5 h-full rounded-l-full flex justify-center items-center min-w-[50px] max-md:min-w-[50px]">
                    <img src={icon} className={iconClassName} alt={iconAlt} />
                </span>
                <input
                    className="border-none h-full ml-3 text-lg outline-none bg-white flex-1 px-0 max-md:ml-0 max-md:pl-3 overflow-hidden text-ellipsis whitespace-nowrap pr-3"
                    type={inputType}
                    name={name}
                    id={id || name}
                    placeholder={placeholder}
                    onChange={(e) => handleChange(e.target.value)}
                    value={value}
                    autoComplete={autoComplete || (type === "email" ? "email" : type === "password" ? "current-password" : "off")}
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
    );
};

export default FormInputField;
