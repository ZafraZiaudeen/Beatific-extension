import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/api/hooks";
import { setFieldValue, setFieldError } from "@/api/slices/formSlice";
import eyeOpen from "../../assets/images/eyeOpen.svg";
import eyeClosed from "../../assets/images/eyeClosed.svg";

interface SettingsPasswordFieldProps {
    form: string;
    name: string;
    placeholder?: string;
    validate?: (value: string) => string | undefined;
    dotColor?: string;
    className?: string;
}

const SettingsPasswordField: React.FC<SettingsPasswordFieldProps> = ({
    form,
    name,
    placeholder = "",
    validate,
    dotColor = "#65d6ff",
    className = "",
}) => {
    const dispatch = useAppDispatch();
    const storedValue = useAppSelector((state) => state.form.forms[form]?.[name]);
    const value = typeof storedValue === "string" ? storedValue : "";
    const error = useAppSelector((state) => state.form.errors[form]?.[name]);

    const [passwordVisible, setPasswordVisible] = useState(false);

    const handleChange = (newValue: string) => {
        dispatch(setFieldValue({ form, name, value: newValue }));

        if (validate) {
            const validationError = validate(newValue);
            dispatch(setFieldError({ form, name, error: validationError }));
        }
    };

    return (
        <div className={`w-full flex flex-col ${className}`}>
            <div className="w-full flex items-center py-1 px-[30px]">
                <div
                    className="h-[7px] w-[7px] min-w-[7px] rounded-full"
                    style={{ backgroundColor: dotColor }}
                />
                <div className="ml-[14px] w-[270px] h-[28px] border-[0.7px] border-[#ffe0e0] rounded-full flex items-center">
                    <input
                        type={passwordVisible ? "text" : "password"}
                        placeholder={placeholder}
                        value={value}
                        onChange={(e) => handleChange(e.target.value)}
                        className="w-[270px] h-[26px] rounded-full border-none pl-[15px] text-[12px] focus:outline-[#c62ef8]"
                    />
                    <button
                        onClick={() => setPasswordVisible(!passwordVisible)}
                        className="mr-[17px] mt-[4.75px]"
                        type="button"
                    >
                        <img
                            src={passwordVisible ? eyeOpen : eyeClosed}
                            alt="toggle password"
                            className="w-[18px] h-[18px]"
                        />
                    </button>
                </div>
            </div>
            {error && (
                <div className="text-red-500 text-[10px] mt-1 ml-[51px]">
                    {error}
                </div>
            )}
        </div>
    );
};

export default SettingsPasswordField;
