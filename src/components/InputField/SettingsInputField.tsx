import { useAppDispatch, useAppSelector } from "@/api/hooks";
import { setFieldValue, setFieldError } from "@/api/slices/formSlice";

interface SettingsInputFieldProps {
    form: string;
    name: string;
    type?: string;
    placeholder?: string;
    validate?: (value: string) => string | undefined;
    disabled?: boolean;
    dotColor?: string;
    className?: string;
}

const SettingsInputField: React.FC<SettingsInputFieldProps> = ({
    form,
    name,
    type = "text",
    placeholder = "",
    validate,
    disabled = false,
    dotColor = "#ffd93b",
    className = "",
}) => {
    const dispatch = useAppDispatch();
    const storedValue = useAppSelector((state) => state.form.forms[form]?.[name]);
    const value = typeof storedValue === "string" ? storedValue : "";
    const error = useAppSelector((state) => state.form.errors[form]?.[name]);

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
                <input
                    type={type}
                    value={value}
                    onChange={(e) => handleChange(e.target.value)}
                    disabled={disabled}
                    placeholder={placeholder}
                    className={`ml-[14px] w-[270px] h-[28px] border-[0.7px] border-[#ffe0e0] rounded-full pl-[15px] text-[12px] ${disabled
                            ? "text-[#9d9797] cursor-not-allowed"
                            : "text-[#9d9797] focus:text-black focus:outline-[#c62ef8]"
                        }`}
                />
            </div>
            {error && (
                <div className="text-red-500 text-[10px] mt-1 ml-[51px]">
                    {error}
                </div>
            )}
        </div>
    );
};

export default SettingsInputField;
