import { useRef, useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/api/hooks";
import { setFieldValue, setFieldError } from "@/api/slices/formSlice";

interface FormRegistrationInputProps {
    form: string;
    name: string;
    iconSrc?: string;
    iconAlt?: string;
    iconSizeClass?: string;
    placeholder?: string;
    type?: string;
    validate?: (value: string) => string | undefined;
    onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
    autoComplete?: string;
    rightContent?: React.ReactNode;
    onRightClick?: () => void;
    isCodeField?: boolean;
}

const FormRegistrationInput: React.FC<FormRegistrationInputProps> = ({
    form,
    name,
    iconSrc = "",
    iconAlt = "",
    iconSizeClass = "w-[15.16px] h-[11.38px]",
    placeholder = "",
    type = "text",
    validate,
    onKeyDown,
    autoComplete,
    rightContent,
    onRightClick,
    isCodeField = false,
}) => {
    const dispatch = useAppDispatch();
    const storedValue = useAppSelector((state) => state.form.forms[form]?.[name]);
    const value = typeof storedValue === 'string' ? storedValue : '';
    const error = useAppSelector((state) => state.form.errors[form]?.[name]);

    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
    const [codeDigits, setCodeDigits] = useState<string[]>(
        isCodeField ? (value.split('').slice(0, 6).concat(Array(6).fill('')).slice(0, 6)) : []
    );

    useEffect(() => {
        if (isCodeField && value) {
            const digits = value.split('').slice(0, 6).concat(Array(6).fill('')).slice(0, 6);
            setCodeDigits(digits);
        }
    }, [value, isCodeField]);

    const handleChange = (newValue: string) => {
        dispatch(setFieldValue({ form, name, value: newValue }));

        if (validate) {
            const validationError = validate(newValue);
            dispatch(setFieldError({ form, name, error: validationError }));
        }
    };

    const handleCodeChange = (index: number, digitValue: string) => {
        if (!/^\d*$/.test(digitValue)) return;

        const newDigits = [...codeDigits];
        newDigits[index] = digitValue.slice(-1);
        setCodeDigits(newDigits);

        const newCode = newDigits.join('');
        handleChange(newCode);

        if (digitValue && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleCodeKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace' && !codeDigits[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
        if (e.key === 'ArrowLeft' && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
        if (e.key === 'ArrowRight' && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
        if (onKeyDown) {
            onKeyDown(e);
        }
    };

    if (isCodeField) {
        return (
            <div className="relative w-full md:w-auto">
                <div className="border-2 border-transparent rounded-full p-0.5 transition-colors duration-300">
                    <div className="gradient-border p-0.5 flex justify-center items-center rounded-full">
                        <div className="w-full md:w-[640px] h-[49px] border border-white bg-white rounded-full flex items-center justify-center px-3 md:px-4">
                            <div className="flex gap-2">
                                {[0, 1, 2, 3, 4, 5].map((index) => (
                                    <input
                                        key={index}
                                        ref={(el) => { inputRefs.current[index] = el; }}
                                        type="text"
                                        inputMode="numeric"
                                        maxLength={1}
                                        className="w-8 md:w-10 h-8 md:h-10 text-center text-lg md:text-xl font-semibold border-b-2 border-gray-300 focus:border-purple-500 outline-none bg-transparent text-black"
                                        value={codeDigits[index] || ''}
                                        onChange={(e) => handleCodeChange(index, e.target.value)}
                                        onKeyDown={(e) => handleCodeKeyDown(index, e)}
                                        onFocus={(e) => e.target.select()}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
                {error && (
                    <div className="text-red-300 text-sm mt-2 text-center bg-red-900/30 px-4 py-1 rounded">
                        {error}
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="relative w-full md:w-auto">
            <div className="border-2 border-transparent rounded-full p-0.5 transition-colors duration-300">
                <div className="gradient-border p-0.5 flex justify-center items-center rounded-full">
                    <div className="w-full md:w-[640px] h-[49px] border border-white bg-white rounded-full text-base md:text-lg flex items-center relative overflow-hidden">
                        {iconSrc && (
                            <span className="w-[50px] bg-gray-100 pl-2.5 pr-2.5 h-full rounded-l-full flex justify-center items-center min-w-[50px]">
                                <img src={iconSrc} className={iconSizeClass} alt={iconAlt} />
                            </span>
                        )}
                        <input
                            className="border-none h-full ml-3 text-base md:text-lg outline-none bg-white flex-1 px-0 overflow-hidden text-ellipsis whitespace-nowrap pr-3 text-black"
                            type={type}
                            name={name}
                            placeholder={placeholder}
                            value={value}
                            onChange={(e) => handleChange(e.target.value)}
                            onKeyDown={onKeyDown}
                            autoComplete={autoComplete || "off"}
                            style={{ backgroundColor: 'white' }}
                        />
                        {rightContent && (
                            <span
                                className="flex justify-center items-center h-full cursor-pointer ml-2.5 mr-3"
                                onClick={onRightClick}
                            >
                                {rightContent}
                            </span>
                        )}
                    </div>
                </div>
            </div>
            {error && (
                <div className="text-red-300 text-sm mt-2 ml-4 bg-red-900/30 px-3 py-1 rounded inline-block">
                    {error}
                </div>
            )}
        </div>
    );
};

export default FormRegistrationInput;
