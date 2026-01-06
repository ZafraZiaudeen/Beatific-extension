interface RegistrationInputFieldProps {
  iconSrc: string;
  iconAlt: string;
  iconSizeClass?: string;
  placeholder: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  inputRef?: React.Ref<HTMLInputElement>;
  autoComplete?: string;
  rightContent?: React.ReactNode;
  onRightClick?: () => void;

  // For confirmation code step
  isCodeField?: boolean;
  codeValue?: string;
  onCodeChange?: (newCode: string) => void;
  codeRef?: React.Ref<HTMLInputElement>;
}

const RegistrationInputField: React.FC<RegistrationInputFieldProps> = ({
  iconSrc,
  iconAlt,
  iconSizeClass = "w-[24px] h-[24px]",
  placeholder,
  type = "text",
  value,
  onChange,
  onKeyDown,
  inputRef,
  autoComplete,
  rightContent,
  onRightClick,
  isCodeField = false,
  codeValue = "",
  onCodeChange,
  codeRef,
}) => {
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
                    ref={index === 0 ? codeRef : null}
                    type="text"
                    maxLength={1}
                    className="w-8 md:w-10 h-8 md:h-10 text-center text-lg md:text-xl font-semibold border-b-2 border-gray-300 focus:border-purple-500 outline-none bg-transparent text-black"
                    value={codeValue[index] || ""}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (/^\d*$/.test(val)) {
                        const newCode = codeValue.split("");
                        newCode[index] = val;
                        onCodeChange?.(newCode.join(""));
                        if (val && index < 5) {
                          const next = e.target.parentElement?.children[index + 1] as HTMLInputElement;
                          next?.focus();
                        }
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Backspace" && !codeValue[index] && index > 0) {
                        const prev = e.currentTarget.parentElement?.children[index - 1] as HTMLInputElement;
                        prev?.focus();
                      }
                      if (e.key === "ArrowLeft" && index > 0) {
                        e.preventDefault();
                        const prev = e.currentTarget.parentElement?.children[index - 1] as HTMLInputElement;
                        prev?.focus();
                      }
                      if (e.key === "ArrowRight" && index < 5) {
                        e.preventDefault();
                        const next = e.currentTarget.parentElement?.children[index + 1] as HTMLInputElement;
                        next?.focus();
                      }
                      onKeyDown?.(e);
                    }}
                    onFocus={(e) => e.target.select()}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full md:w-auto">
      <div className="border-2 border-transparent rounded-full p-0.5 transition-colors duration-300">
        <div className="gradient-border p-0.5 flex justify-center items-center rounded-full">
          <div className="w-full md:w-[640px] h-[49px] border border-white bg-white rounded-full text-base md:text-lg flex items-center relative overflow-hidden">
            <span className="w-[50px] bg-gray-100 pl-2.5 pr-2.5 h-full rounded-l-full flex justify-center items-center min-w-[50px]">
              <img src={iconSrc} className={iconSizeClass} alt={iconAlt} />
            </span>
            <input
              ref={inputRef}
              className="border-none h-full ml-3 text-base md:text-lg outline-none bg-white flex-1 px-0 overflow-hidden text-ellipsis whitespace-nowrap pr-3 text-black"
              type={type}
              placeholder={placeholder}
              value={value}
              onChange={onChange}
              onKeyDown={onKeyDown}
              autoComplete={autoComplete}
              style={{ backgroundColor: "white" }}
            />
            {rightContent && (
              <span
                onClick={onRightClick}
                className="flex justify-center items-center h-full cursor-pointer ml-2.5 mr-3"
              >
                {rightContent}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationInputField;