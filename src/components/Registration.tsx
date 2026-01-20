import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAlert } from "@/contexts/AlertContext";
import { useAppDispatch, useAppSelector } from "@/api/hooks";
import { registerUser } from "@/actions/authAction";
import { clearError } from "@/slices/authSlice";
import { resetForm } from "@/slices/formSlice";
import {
  validateEmail,
  validatePassword,
  validateName,
  validateConfirmCode,
} from "@/utils/formValidation";
import AuthApi from "@/api/authApi";
import RegistrationStep1 from "./RegistrationSteps/RegistrationStep1";
import RegistrationStep2 from "./RegistrationSteps/RegistrationStep2";
import RegistrationStep3 from "./RegistrationSteps/RegistrationStep3";
import RegistrationStep4 from "./RegistrationSteps/RegistrationStep4";

import smile from "../assets/images/520464@2x.png";
import locked from "../assets/images/locked.png";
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

  const name = useAppSelector((state) => state.form.forms.registration?.name);
  const email = useAppSelector((state) => state.form.forms.registration?.email);
  const confirmCode = useAppSelector((state) => state.form.forms.registration?.confirmCode);
  const password = useAppSelector((state) => state.form.forms.registration?.password);

  const [step, setStep] = useState<"1" | "2" | "3" | "4">("1");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [registrationCompleted, setRegistrationCompleted] = useState(false);
  const [isCodeVerified, setIsCodeVerified] = useState(false);
  const [isSendingCode, setIsSendingCode] = useState(false);

  const nameValue = typeof name === "string" ? name : "";
  const emailValue = typeof email === "string" ? email : "";
  const confirmCodeValue = typeof confirmCode === "string" ? confirmCode : "";
  const passwordValue = typeof password === "string" ? password : "";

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
    if (isAuthenticated && registrationCompleted) {
      dispatch(resetForm("registration"));
      showAlert("Registration successful! Welcome to Beatific! 🎉", false, false);
      setRegistrationCompleted(false); // Reset for future registrations
      // navigate("/dashboard");
    }
  }, [isAuthenticated, registrationCompleted, showAlert, navigate, dispatch]);

  useEffect(() => {
    if (error) {
      showAlert(error, true, true);
      dispatch(clearError());
    }
  }, [error, showAlert, dispatch]);

  const handleLoginRedirect = () => {
    dispatch(resetForm("registration"));
    dispatch(clearError());
    onLoginClick?.();
    navigate("/sign-in");
  };

  const setSteps = () => {};

  const handleNameNext = () => {
    const error = validateName(nameValue);
    if (error) {
      showAlert(error, true, true);
      return;
    }
    setStep("2");
  };

  const handleEmailNext = async (e: React.FormEvent) => {
    e.preventDefault();
    const error = validateEmail(emailValue);
    if (error) {
      showAlert(error, true, true);
      return;
    }

    // Send confirmation code to email
    try {
      setIsSendingCode(true);
      const response = await AuthApi.sendConfirmEmailCode(emailValue.trim());
      if (response.success) {
        showAlert("Verification code sent to your email! Please check your inbox.", false, false);
        setStep("3");
      } else {
        showAlert(response.message || "Failed to send verification code", true, true);
      }
    } catch (err: any) {
      showAlert(err?.message || "Failed to send verification code. Please try again.", true, true);
    } finally {
      setIsSendingCode(false);
    }
  };

  const handleConfirmCodeNext = async (e: React.FormEvent) => {
    e.preventDefault();
    const error = validateConfirmCode(confirmCodeValue);
    if (error) {
      showAlert(error, true, true);
      return;
    }

    // Verify the confirmation code
    try {
      const response = await AuthApi.verifyEmailCode(emailValue.trim(), confirmCodeValue.trim());
      if (response.success) {
        setIsCodeVerified(true);
        showAlert("Email verified successfully!", false, false);
        setStep("4");
      } else {
        showAlert(response.message || "Invalid verification code", true, true);
      }
    } catch (err: any) {
      showAlert(err?.message || "Failed to verify code. Please try again.", true, true);
    }
  };

  const handleResendCode = async () => {
    try {
      setIsSendingCode(true);
      const response = await AuthApi.sendConfirmEmailCode(emailValue.trim());
      if (response.success) {
        showAlert("Verification code resent to your email!", false, false);
      } else {
        showAlert(response.message || "Failed to resend verification code", true, true);
      }
    } catch (err: any) {
      showAlert(
        err?.message || "Failed to resend verification code. Please try again.",
        true,
        true
      );
    } finally {
      setIsSendingCode(false);
    }
  };

  const handlePasswordSubmit = async () => {
    const error = validatePassword(passwordValue);
    if (error) {
      showAlert(error, true, true);
      return;
    }

    if (!isCodeVerified) {
      showAlert("Please verify your email first", true, true);
      setStep("3");
      return;
    }

    try {
      await dispatch(
        registerUser({
          name: nameValue.trim(),
          email: emailValue.trim(),
          confirmCode: confirmCodeValue.trim(),
          password: passwordValue.trim(),
        })
      ).unwrap();

      setRegistrationCompleted(true);
      setIsCodeVerified(false);
      dispatch(resetForm("registration"));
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
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-[30px] h-[22px]"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
      />
    </svg>
  ) : (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-[30px] h-[22px]"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
      />
    </svg>
  );

  let formContent;
  if (step === "1") {
    formContent = (
      <RegistrationStep1
        steps={steps}
        setSteps={setSteps}
        loading={loading}
        validateName={validateName}
        handleNameNext={handleNameNext}
      />
    );
  } else if (step === "2") {
    formContent = (
      <RegistrationStep2
        setStep={setStep}
        loading={loading || isSendingCode}
        handleEmailNext={handleEmailNext}
        progressBadges={progressBadges}
      />
    );
  } else if (step === "3") {
    formContent = (
      <RegistrationStep3
        setStep={setStep}
        loading={loading}
        handleConfirmCodeNext={handleConfirmCodeNext}
        handleResendCode={handleResendCode}
        showAlert={showAlert}
        progressBadges={progressBadges}
        isSendingCode={isSendingCode}
      />
    );
  } else if (step === "4") {
    formContent = (
      <RegistrationStep4
        setStep={setStep}
        loading={loading}
        passwordVisible={passwordVisible}
        togglePasswordVisibility={togglePasswordVisibility}
        password={password}
        handlePasswordSubmit={handlePasswordSubmit}
        progressBadges={progressBadges}
        eyeIcon={eyeIcon}
      />
    );
  }

  return (
    <main
      className="fixed w-full h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="absolute inset-0 bg-black/30 z-0" />

      <section className="relative z-10 text-white w-full max-w-[95vw] mx-auto mt-8">
        <div className="w-full flex flex-col items-center justify-start">
          <div className="flex justify-center items-center">
            <img
              width={step === "2" ? 65 : 68}
              height={step === "2" ? 65 : 68}
              src={step === "2" ? locked : smile}
              className={step === "2" ? "w-[65px] h-[65px]" : "w-[68px] h-[68px]"}
              alt={step === "2" ? "Padlock" : "Smiling face"}
            />
          </div>

          <h1
            className={`font-quicksand font-[200] text-[2rem] leading-none mt-[24.5px] text-center tracking-normal text-white max-md:px-4`}
            style={{ textShadow: "0px 4px 10px rgba(0,0,0,0.5)" }}
          >
            Hi Amazing{nameValue ? `, ${nameValue.split(" ")[0]}!` : ""}
          </h1>

          <form className="w-full flex flex-col items-center gap-4 min-h-[450px] justify-start">
            {formContent}
          </form>
        </div>
      </section>

      <div className="fixed left-1/2 transform -translate-x-1/2 bottom-4 md:bottom-8 flex flex-col items-center justify-center text-white z-10 w-full px-4">
        <div
          className="flex items-center justify-center gap-3 md:gap-5 text-xs md:text-sm tracking-widest font-semibold max-md:flex-col max-md:gap-2"
          style={{ textShadow: "0px 4px 7px rgba(0, 0, 0, 0.6)" }}
        >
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
