import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAlert } from "@/contexts/AlertContext";
import { useAppDispatch, useAppSelector } from "@/api/hooks";
import { registerUser } from "@/actions/authAction";
import { clearError } from "@/api/slices/authSlice";
import { validateEmail } from "@/utils/validation";
import {
  WriteName,
  WriteEmail,
  WriteEmailConfirmation,
  WritePassword,
} from "./TypeWriter/TypeWriterComponents";

import ArrowButton from "@/components/Button/ArrowButton";
import BackButton from "@/components/Button/BackButton";
import RegistrationInputField from "@/components/InputField/RegistrationInput";

import smile from "../assets/images/520464@2x.png";
import smallSmile from "../assets/images/smallsmiley.png";
import mail from "../assets/images/482947.svg";
import lock from "../assets/images/2886699.svg";
import padlock from "../assets/images/padlock.svg";
import badge from "../assets/images/badgeMark.svg";
import arrowBtnSignUp from "../assets/images/arrowBtnLoginTransparent.svg";
import bgImage from "../assets/bgImages/3.jpg";

interface RegistrationProps {
  onLoginClick?: () => void;
}

const Registration: React.FC<RegistrationProps> = ({ onLoginClick = () => {} }) => {
  const { showAlert } = useAlert();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  
  const { loading, error, isAuthenticated } = useAppSelector((state) => state.auth);
  
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const confirmCodeRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState<"1" | "2" | "3" | "4">(() => {
    const saved = localStorage.getItem("registrationForm");
    if (saved) {
      const data = JSON.parse(saved);
      return data.step || "1";
    }
    return "1";
  });

  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem("registrationForm");
    if (saved) {
      const data = JSON.parse(saved);
      return {
        name: data.name || "",
        email: data.email || "",
        confirmCode: data.confirmCode || "",
        password: data.password || "",
      };
    }
    return {
      name: "",
      email: "",
      confirmCode: "",
      password: "",
    };
  });

  const [passwordVisible, setPasswordVisible] = useState(false);

  const { name, email, confirmCode, password } = formData;

  const steps = {
    stepOne: step >= "2",
    stepTwo: step >= "3",
    stepThree: step >= "4",
    stepFour: false,
  };

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  useEffect(() => {
    if (isAuthenticated) {
      localStorage.removeItem("registrationForm");
      showAlert("Registration successful! Welcome to Beatific! 🎉", false, false);
      // navigate("/dashboard");
    }
  }, [isAuthenticated, showAlert, navigate]);

  useEffect(() => {
    if (error) {
      showAlert(error, true, true);
      dispatch(clearError());
    }
  }, [error, showAlert, dispatch]);

  useEffect(() => {
    if (!name && !email && !confirmCode && !password) return;
    localStorage.setItem(
      "registrationForm",
      JSON.stringify({ ...formData, step })
    );
  }, [formData, step, name, email, confirmCode, password]);

  useEffect(() => {
    if (step === "1") nameRef.current?.focus();
    else if (step === "2") emailRef.current?.focus();
    else if (step === "3") confirmCodeRef.current?.focus();
    else if (step === "4") passwordRef.current?.focus();
  }, [step]);

  const updateFormData = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLoginRedirect = () => {
    localStorage.removeItem("registrationForm");
    dispatch(clearError());
    onLoginClick?.();
    navigate("/sign-in");
  };

  const setSteps = () => {
    // This setter is used by TypeWriter components to track progress
    // Step progression is handled by setStep instead
  };

  const handleNameNext = () => {
    if (!name.trim()) {
      showAlert("Please enter your name", true, true);
      return;
    }
    setStep("2");
  };

  const handleEmailNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      showAlert("Email is required", true, true);
      return;
    }
    if (!validateEmail(email)) {
      showAlert("Please enter a valid email address", true, true);
      return;
    }
    setStep("3");
  };

  const handleConfirmCodeNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (!confirmCode.trim()) {
      showAlert("Please enter the confirmation code", true, true);
      return;
    }
    if (confirmCode.length !== 6) {
      showAlert("Confirmation code must be 6 digits", true, true);
      return;
    }
    setStep("4");
  };

  const handlePasswordSubmit = async () => {
    if (!password.trim()) {
      showAlert("Password is required", true, true);
      return;
    }
    if (password.length < 6) {
      showAlert("Password must be at least 6 characters long", true, true);
      return;
    }

    try {
      await dispatch(registerUser({
        name: name.trim(),
        email: email.trim(),
        confirmCode: confirmCode.trim(),
        password: password.trim(),
      })).unwrap();
      
      setFormData({
        name: "",
        email: "",
        confirmCode: "",
        password: "",
      });
      setStep("1");
    } catch (err) {
      console.error("Registration failed:", err);
    }
  };

  const togglePasswordVisibility = () => setPasswordVisible(!passwordVisible);

  const progressBadges = ["1", "2", "3", "4"].map((s) => (
    <img
      key={s}
      src={badge}
      className={`w-[30px] h-[30px] ${step >= s ? (step === s ? "scale-110 transition-transform duration-200" : "") : "opacity-50"}`}
      alt="badge"
    />
  ));

  const eyeIcon = passwordVisible ? (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-[30px] h-[22px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  ) : (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-[30px] h-[22px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
    </svg>
  );

  let formContent;
  if (step === "1") {
    formContent = (
      <div className="flex flex-col items-center w-full">
        <div className="w-full mb-8 min-h-[80px] flex items-center justify-center max-md:mb-6 max-md:min-h-[38px]">
          <WriteName steps={steps} setSteps={setSteps} />
        </div>

        <div className="hidden md:flex items-center gap-4">
          <RegistrationInputField
            iconSrc={smallSmile}
            iconAlt="smile icon"
            iconSizeClass="w-[24px] h-[24px]"
            placeholder="Name"
            value={name}
            onChange={(e) => updateFormData("name", e.target.value)}
            onKeyDown={(e) => e.code === "Enter" && handleNameNext()}
            inputRef={nameRef}
            autoComplete="off"
          />
          <ArrowButton onClick={handleNameNext} disabled={loading} />
        </div>

        <div className="md:hidden w-full flex flex-col items-center gap-4">
          <RegistrationInputField
            iconSrc={smallSmile}
            iconAlt="smile icon"
            iconSizeClass="w-[24px] h-[24px]"
            placeholder="Name"
            value={name}
            onChange={(e) => updateFormData("name", e.target.value)}
            onKeyDown={(e) => e.code === "Enter" && handleNameNext()}
            inputRef={nameRef}
            autoComplete="off"
          />
          <ArrowButton onClick={handleNameNext} disabled={loading} isMobile />
        </div>

        <div className="flex items-center justify-center gap-2 mt-8">
          <img src={badge} className="w-[30px] h-[30px] scale-110 transition-transform duration-200" alt="badge" />
          <div className="w-[10px] h-[10px] rounded-full bg-white/30" />
          <div className="w-[10px] h-[10px] rounded-full bg-white/30" />
          <div className="w-[10px] h-[10px] rounded-full bg-white/30" />
        </div>
      </div>
    );
  } else if (step === "2") {
    formContent = (
      <div className="flex flex-col items-center w-full">
        <div className="w-full mb-8 min-h-[80px] flex items-center justify-center max-md:mb-6 max-md:min-h-[38px]">
          <WriteEmail />
        </div>
        <BackButton onClick={() => setStep("1")} isMobileTopLeft />

        <div className="flex flex-col md:flex-row items-center gap-4 w-full max-w-[90vw] md:w-auto">
          <BackButton onClick={() => setStep("1")} />
          <RegistrationInputField
            iconSrc={mail}
            iconAlt="mail icon"
            iconSizeClass="w-[15.16px] h-[11.38px]"
            placeholder="email"
            type="email"
            value={email}
            onChange={(e) => updateFormData("email", e.target.value)}
            onKeyDown={(e) => e.code === "Enter" && handleEmailNext(e)}
            inputRef={emailRef}
            autoComplete="email"
          />
          <ArrowButton 
            onClick={() => handleEmailNext(new Event("submit") as unknown as React.FormEvent)} 
            disabled={loading} 
          />
          <ArrowButton 
            onClick={() => handleEmailNext(new Event("submit") as unknown as React.FormEvent)} 
            disabled={loading} 
            isMobile 
          />
        </div>

        <div className="flex items-center justify-center gap-2 mt-8">{progressBadges}</div>
      </div>
    );
  } else if (step === "3") {
    formContent = (
      <div className="flex flex-col items-center w-full">
        <div className="w-full mb-8 min-h-[80px] flex items-center justify-center max-md:mb-6 max-md:min-h-[38px]">
          <WriteEmailConfirmation />
        </div>
        <BackButton onClick={() => setStep("2")} isMobileTopLeft />

        <div className="flex flex-col md:flex-row items-center gap-4 w-full max-w-[90vw] md:w-auto">
          <BackButton onClick={() => setStep("2")} />
          <RegistrationInputField
            isCodeField
            codeValue={confirmCode}
            onCodeChange={(value) => updateFormData("confirmCode", value)}
            onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => e.key === "Enter" && handleConfirmCodeNext(e as unknown as React.FormEvent)}
            codeRef={confirmCodeRef}
            iconSrc=""
            iconAlt=""
            placeholder=""
            value=""
            onChange={() => {}}
          />
          <ArrowButton 
            onClick={() => handleConfirmCodeNext(new Event("submit") as unknown as React.FormEvent)} 
            disabled={loading} 
          />
          <ArrowButton 
            onClick={() => handleConfirmCodeNext(new Event("submit") as unknown as React.FormEvent)} 
            disabled={loading} 
            isMobile 
          />
        </div>

        <div className="flex items-center justify-center gap-2 mt-8">{progressBadges}</div>

        <div className="mt-6 text-center">
          <p className="text-white text-sm" style={{ textShadow: "0px 2px 4px rgba(0, 0, 0, 0.6)" }}>
            Can't find it?{" "}
            <button
              type="button"
              onClick={() => showAlert("Verification code resent to your email", false, false)}
              className="underline hover:opacity-80"
              disabled={loading}
            >
              Resend the secret code
            </button>
          </p>
        </div>
      </div>
    );
  } else if (step === "4") {
    formContent = (
      <div className="flex flex-col items-center w-full">
        <div className="w-full mb-8 min-h-[80px] flex items-center justify-center max-md:mb-6 max-md:min-h-[38px]">
          <WritePassword />
        </div>
        <BackButton onClick={() => setStep("3")} isMobileTopLeft />

        <div className="flex flex-col md:flex-row items-center gap-4 w-full max-w-[90vw] md:w-auto">
          <BackButton onClick={() => setStep("3")} />
          <RegistrationInputField
            iconSrc={lock}
            iconAlt="lock icon"
            iconSizeClass="w-[13.36px] h-[17.76px]"
            placeholder="password"
            type={passwordVisible ? "text" : "password"}
            value={password}
            onChange={(e) => updateFormData("password", e.target.value)}
            onKeyDown={(e) => e.code === "Enter" && handlePasswordSubmit()}
            inputRef={passwordRef}
            autoComplete="current-password"
            rightContent={eyeIcon}
            onRightClick={togglePasswordVisibility}
          />
          <ArrowButton 
            onClick={handlePasswordSubmit} 
            disabled={!password || loading} 
            loading={loading} 
          />
          <ArrowButton 
            onClick={handlePasswordSubmit} 
            disabled={!password || loading} 
            loading={loading} 
            isMobile 
          />
        </div>

        <div className="flex items-center justify-center gap-2 mt-8">{progressBadges}</div>
      </div>
    );
  }

  return (
    <main
      className="fixed w-full h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="absolute inset-0 bg-black/30 z-0" />

      <section className="relative z-10 text-white w-full max-w-[95vw] mx-auto" style={{ paddingTop: "10vh", paddingBottom: "20vh" }}>
        <div className="w-full flex flex-col items-center justify-start">
          <div className="flex justify-center mb-4">
            <img
              width={step === "2" ? 65 : 68}
              height={step === "2" ? 65 : 68}
              src={step === "2" ? padlock : smile}
              className={step === "2" ? "w-[65px] h-[65px]" : "w-[68px] h-[68px]"}
              alt={step === "2" ? "Padlock" : "Smiling face"}
            />
          </div>

          <h1
            className="font-quicksand text-xl md:text-2xl mb-3 text-center tracking-normal text-white max-md:px-4"
            style={{ textShadow: "0px 4px 10px rgba(0, 0, 0, 0.5)" }}
          >
            Hi Amazing{name ? `, ${name.split(" ")[0]}!` : ""}{" "}
          </h1>

          <form className="w-full flex flex-col items-center">{formContent}</form>
        </div>
      </section>

      <div className="fixed left-1/2 transform -translate-x-1/2 bottom-4 md:bottom-8 flex flex-col items-center justify-center text-white z-10 w-full px-4">
        <p className="text-xs md:text-sm text-center mb-3 md:mb-4 max-w-[800px] opacity-90 leading-relaxed max-md:px-2" style={{ textShadow: "0px 2px 4px rgba(0, 0, 0, 0.6)" }}>
          By continuing, you agree to Beatific Consumer Terms and Acceptable Use Policy, and acknowledge our{" "}
          <a href="#" className="underline hover:opacity-100">Privacy Policy.</a>
        </p>

        <div className="flex items-center justify-center gap-3 md:gap-5 text-xs md:text-sm tracking-widest font-semibold max-md:flex-col max-md:gap-2" style={{ textShadow: "0px 4px 7px rgba(0, 0, 0, 0.6)" }}>
          <p className="max-md:text-center">HAVE AN ACCOUNT?</p>
          <div className="flex items-center gap-3 md:gap-5 max-md:flex-row">
            <p>LOG IN</p>
            <button
              type="button"
              onClick={handleLoginRedirect}
              disabled={loading}
              className="w-[89px] h-[30px] rounded-full border border-white/40 flex justify-center items-center transition-colors duration-300 ease-in-out hover:bg-[#55b72e] hover:cursor-pointer flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ boxShadow: "0px 4px 36px 0px rgba(53, 54, 54, 0.45)" }}
            >
              <img src={arrowBtnSignUp} className="h-[31px] w-[92px]" alt="Arrow" />
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Registration;