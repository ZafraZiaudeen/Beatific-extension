import { useState, useEffect } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useAlert } from "@/contexts/AlertContext";
import { useAppDispatch, useAppSelector } from "@/api/hooks";
import { setFieldValue } from "@/slices/formSlice";
import { validatePassword } from "@/utils/formValidation";
import AuthApi from "@/api/authApi";
import { WriteNewPassword, WriteConfirmPassword } from "../TypeWriter/TypeWriterComponents";

import ArrowButton from "@/components/Button/ArrowButton";
import BackButton from "@/components/Button/BackButton";
import FormRegistrationInput from "@/components/InputField/FormRegistrationInput";

import badge from "../../assets/images/badgeMark.svg";
import veniceBackground from "@/assets/images/venice-background.jpg";
import lock from "../../assets/images/2886699.svg";
import locked from "../../assets/images/locked.png";

const ResetPassword: React.FC = () => {
  const navigate = useNavigate();

  const { email: emailPathParam, token: tokenPathParam } = useParams<{
    email?: string;
    token?: string;
  }>();
  const [searchParams] = useSearchParams();

  const emailParam = searchParams.get("email") || emailPathParam;
  const tokenParam = searchParams.get("token") || tokenPathParam;

  const { showAlert } = useAlert();
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<"1" | "2">("1");
  const [passwordVisible1, setPasswordVisible1] = useState(false);
  const [passwordVisible2, setPasswordVisible2] = useState(false);

  const password1Val = useAppSelector((state) => state.form.forms.resetPassword?.password1);
  const password2Val = useAppSelector((state) => state.form.forms.resetPassword?.password2);

  const password1Value = typeof password1Val === "string" ? password1Val : "";
  const password2Value = typeof password2Val === "string" ? password2Val : "";

  useEffect(() => {
    if (!emailParam || !tokenParam) {
      showAlert("Invalid reset link. Please request a new password reset.", true, true);
      setTimeout(() => navigate("/forgot-password"), 3000);
    }
  }, [emailParam, tokenParam, navigate, showAlert]);

  useEffect(() => {
    dispatch(setFieldValue({ form: "resetPassword", name: "password1", value: "" }));
    dispatch(setFieldValue({ form: "resetPassword", name: "password2", value: "" }));
  }, [dispatch]);

  const handleNewPasswordNext = () => {
    const error = validatePassword(password1Value);
    if (error) {
      showAlert(error, true, true);
      return;
    }
    setStep("2");
  };

  const handleConfirmPasswordSubmit = async () => {
    if (!password2Value.trim()) {
      showAlert("Please confirm your password", true, true);
      return;
    }

    if (password1Value !== password2Value) {
      showAlert("Passwords doesn't match", true, true);
      return;
    }

    const error = validatePassword(password2Value);
    if (error) {
      showAlert(error, true, true);
      return;
    }

    try {
      setLoading(true);

      if (!emailParam || !tokenParam) {
        showAlert("Invalid reset link. Please request a new password reset.", true, true);
        setLoading(false);
        return;
      }

      const result = await AuthApi.changePasswordWithToken(
        emailParam,
        password1Value,
        password2Value,
        tokenParam
      );

      if (result?.success) {
        showAlert("Yeeeees! You just changed your password! 😃", false, false);
        setLoading(false);

        setTimeout(() => {
          navigate("/sign-in");
        }, 3000);
      } else {
        showAlert(result?.message || "Failed to reset password. Please try again.", true, true);
        setLoading(false);
      }
    } catch (error: unknown) {
      console.error("Reset password error:", error);
      const errorMessage =
        (error as { message?: string })?.message || "An error occurred. Please try again.";
      showAlert(errorMessage, true, true);
      setLoading(false);
    }
  };

  const togglePasswordVisibility1 = () => setPasswordVisible1(!passwordVisible1);
  const togglePasswordVisibility2 = () => setPasswordVisible2(!passwordVisible2);

  const progressBadges = ["1", "2"].map((s) => (
    <img
      key={s}
      src={badge}
      className={`w-[30px] h-[30px] ${step >= s ? (step === s ? "scale-110 transition-transform duration-200" : "") : "opacity-50"}`}
      alt="badge"
    />
  ));

  const getEyeIcon = (visible: boolean) =>
    visible ? (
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
      <div className="flex flex-col items-center w-full">
        <div className="w-full mb-8 min-h-[80px] flex items-center justify-center max-md:mb-6 max-md:min-h-[38px]">
          <WriteNewPassword />
        </div>

        <div className="flex flex-col md:flex-row items-center gap-4 w-full max-w-[90vw] md:w-auto">
          <FormRegistrationInput
            form="resetPassword"
            name="password1"
            iconSrc={lock}
            iconAlt="lock icon"
            iconSizeClass="w-[13.36px] h-[17.76px]"
            placeholder="New password"
            type={passwordVisible1 ? "text" : "password"}
            validate={validatePassword}
            onKeyDown={(e) => e.code === "Enter" && handleNewPasswordNext()}
            autoComplete="new-password"
            rightContent={getEyeIcon(passwordVisible1)}
            onRightClick={togglePasswordVisibility1}
          />
          <ArrowButton
            onClick={handleNewPasswordNext}
            disabled={!password1Value}
            loading={loading}
          />
          <ArrowButton
            onClick={handleNewPasswordNext}
            disabled={!password1Value}
            loading={loading}
            isMobile
          />
        </div>

        <div className="flex items-center justify-center gap-2 mt-8">
          <img
            src={badge}
            className="w-[30px] h-[30px] scale-110 transition-transform duration-200"
            alt="badge"
          />
          <div className="w-[10px] h-[10px] rounded-full bg-white/30" />
        </div>
      </div>
    );
  } else if (step === "2") {
    formContent = (
      <div className="flex flex-col items-center w-full">
        <div className="w-full mb-8 min-h-[80px] flex items-center justify-center max-md:mb-6 max-md:min-h-[38px]">
          <WriteConfirmPassword />
        </div>
        <BackButton onClick={() => setStep("1")} isMobileTopLeft />

        <div className="flex flex-col md:flex-row items-center gap-4 w-full max-w-[90vw] md:w-auto">
          <BackButton onClick={() => setStep("1")} />
          <FormRegistrationInput
            form="resetPassword"
            name="password2"
            iconSrc={lock}
            iconAlt="lock icon"
            iconSizeClass="w-[13.36px] h-[17.76px]"
            placeholder="Confirm password"
            type={passwordVisible2 ? "text" : "password"}
            validate={validatePassword}
            onKeyDown={(e) => e.code === "Enter" && handleConfirmPasswordSubmit()}
            autoComplete="new-password"
            rightContent={getEyeIcon(passwordVisible2)}
            onRightClick={togglePasswordVisibility2}
          />
          <ArrowButton
            onClick={handleConfirmPasswordSubmit}
            disabled={!password2Value || loading}
            loading={loading}
          />
          <ArrowButton
            onClick={handleConfirmPasswordSubmit}
            disabled={!password2Value || loading}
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
      style={{ backgroundImage: `url(${veniceBackground})` }}
    >
      <div className="absolute inset-0 bg-black/30 z-0" />

      <section
        className="relative z-10 text-white w-full max-w-[95vw] mx-auto"
        style={{ paddingTop: "10vh", paddingBottom: "20vh" }}
      >
        <div className="w-full flex flex-col items-center justify-start">
          <div className="flex justify-center mb-4">
            <img width={68} height={68} src={locked} className="w-[68px] h-[68px]" alt="Padlock" />
          </div>

          <h1
            className="font-quicksand text-xl md:text-2xl mb-3 text-center tracking-normal text-white max-md:px-4"
            style={{ textShadow: "0px 4px 10px rgba(0, 0, 0, 0.5)" }}
          >
            Set New Password
          </h1>

          <form className="w-full flex flex-col items-center">{formContent}</form>
        </div>
      </section>
    </main>
  );
};

export default ResetPassword;
