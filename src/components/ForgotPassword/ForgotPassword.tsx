import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAlert } from "@/contexts/AlertContext";
import { useAppDispatch, useAppSelector } from "@/api/hooks";
import { setFieldValue } from "@/slices/formSlice";
import { validateEmail } from "@/utils/formValidation";
import AuthApi from "@/api/authApi";

import locked from "@/assets/images/locked.png";
import mail from "@/assets/images/482947.svg";
import arrowBtnSignUp from "@/assets/images/arrowBtnLoginTransparent.svg";
import veniceBackground from "@/assets/images/venice-background.jpg";
import NextButton from "@/components/Button/NextButton";

interface ForgotPasswordProps {
  onLoginClick?: () => void;
}

const ForgotPassword: React.FC<ForgotPasswordProps> = ({ onLoginClick }) => {
  const navigate = useNavigate();
  const { showAlert } = useAlert();
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [messageFromBackend, setMessageFromBackend] = useState("");
  const [emailSent, setEmailSent] = useState(false);

  const email = useAppSelector((state) => state.form.forms.forgotPassword?.email);
  const emailValue = typeof email === "string" ? email : "";

  const emailRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    dispatch(setFieldValue({ form: "forgotPassword", name: "email", value: "" }));
  }, [dispatch]);

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(
      setFieldValue({ form: "forgotPassword", name: "email", value: e.target.value })
    );
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      if (!emailValue.trim()) {
        showAlert("Whoops! We need your email address to proceed.", true, true);
        setLoading(false);
        return;
      }

      const emailError = validateEmail(emailValue);
      if (emailError) {
        showAlert(
          "Oh dear! 😟 Invalid email. Please double-check and retry! 📧😊",
          true,
          true
        );
        setLoading(false);
        return;
      }

      const response = await AuthApi.forgotPassword(emailValue);
      
      const message = response.message || (emailSent
        ? "Please check your email again, it has been re-sent."
        : "Great news! Your password reset instructions are waiting for you in your inbox. 🌟");

      setMessageFromBackend(message);
      showAlert(message, false, true);
      setSubmitted(true);
      setEmailSent(true);
      setLoading(false);
    } catch (error: unknown) {
      console.error("Forgot password error:", error);
      const errorMessage = (error as { message?: string })?.message || "An error occurred. Please try again.";
      showAlert(errorMessage, true, true);
      setLoading(false);
    }
  };

  const openSignUp = () => {
    navigate("/sign-up");
  };

  const handleLoginClick = () => {
    if (onLoginClick) {
      onLoginClick();
    } else {
      navigate("/sign-in");
    }
  };

  return (
    <main
      className="fixed w-full h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${veniceBackground})` }}
    >
      <div className="absolute inset-0 bg-black/20 z-0" />

      <section className="relative z-10 text-white w-full max-w-[95vw] mx-auto">
        <div className="min-h-[445px] max-md:min-h-0 flex flex-col items-center">
          <div className="flex flex-col items-center w-full">
            <img
              width={68}
              height={68}
              src={locked}
              className="w-[68px] h-[68px] object-contain"
              alt="Emoji of padlock"
            />
            <p
              className="mt-[83px] text-[4rem] leading-[4rem] font-canela font-normal tracking-normal text-shadow-md max-md:text-[60px] max-md:mt-[50px]"
            >
              Forgot Password
            </p>
          </div>

          {submitted ? (
            <h2
              className="mt-[87.5px] font-canela-light leading-[26px] text-[26px] font-normal tracking-normal text-center max-w-[600px] max-md:mt-[50px] max-md:text-[20px] max-md:px-4"
              style={{
                textShadow: "rgba(0, 0, 0, 0.5) 0px 4px 10px",
                fontFamily: "Canela Light",
                lineHeight: "1.625rem",
                fontSize: "1.625rem",
              }}
            >
              {messageFromBackend || "Great news! Your password reset instructions are waiting for you in your inbox. 🌟"}
            </h2>
          ) : (
            <div className="w-full flex flex-col items-center">
              <form
                onSubmit={handleEmailSubmit}
                className="flex items-center gap-[62.5px] mt-[56px] mb-[52.5px] px-[2px] max-md:flex-col max-md:gap-10 max-md:mt-10 max-md:mb-10"
              >
                <div className="relative">
                  <div
                    className="flex justify-center items-center rounded-full p-[2px] transition-all duration-300 ml-20 max-md:ml-0"
                    style={{
                      background: "linear-gradient(to right, transparent, transparent)",
                    }}
                    onFocus={(e) => {
                      const parent = e.currentTarget;
                      parent.style.background =
                        "linear-gradient(to right, #ffb600, #ca27ff)";
                    }}
                    onBlur={(e) => {
                      const parent = e.currentTarget;
                      parent.style.background =
                        "linear-gradient(to right, transparent, transparent)";
                    }}
                  >
                        <div className="w-[663px] h-[49px] border border-white bg-white rounded-full flex items-center max-md:w-[80vw]">
                      <span className="w-[50px] bg-[#f2f2f2] h-full rounded-l-full flex justify-center items-center pl-2.5 pr-2.5">
                        <img
                          src={mail}
                          className="w-[15.16px] h-[11.38px]"
                          alt="mail icon"
                        />
                      </span>
                      <input
                        ref={emailRef}
                        type="text"
                        name="email"
                        id="email"
                        placeholder="email"
                        onChange={handleEmailChange}
                        onKeyDown={(e) => {
                          if (e.code === "Enter") {
                            e.preventDefault();
                            handleEmailSubmit(e);
                          }
                        }}
                        value={emailValue}
                        className="border-none h-full w-[88%] m-0 text-[18px] text-black pl-4 rounded-r-full outline-none max-md:text-[16px]"
                      />
                    </div>
                  </div>
                </div>

                <NextButton
                  type="submit"
                  loading={loading}
                  disabled={loading}
                  className="mt-[1px] disabled:bg-[#85858566] disabled:cursor-default max-md:w-[60px] max-md:h-[60px]"
                />
              </form>
            </div>
          )}

          {submitted && (
            <button
              onClick={handleEmailSubmit}
              disabled={loading}
              className="mt-5 tracking-[3px] text-white bg-none border-none outline-none hover:underline disabled:opacity-50"
              style={{ textShadow: "0px 0 20px black" }}
            >
              RESEND INSTRUCTIONS
            </button>
          )}
        </div>
      </section>

      <div
        className="fixed left-1/2 -translate-x-1/2 bottom-5 flex items-center justify-center gap-[50px] tracking-[3px] text-xs font-semibold w-full z-10 max-md:flex-col max-md:gap-3 max-md:px-4"
        style={{ textShadow: "0px 4px 36px rgba(53, 54, 54, 0.45)" }}
      >
          <div className="flex items-center gap-[18px] max-md:flex-col max-md:gap-2">
          <p className="max-md:text-center text-white">HAVE AN ACCOUNT . LOGIN</p>
          <button
            type="button"
            onClick={handleLoginClick}
            className="w-[92px] h-[31px] m-0 hover:cursor-pointer"
          >
            <img src={arrowBtnSignUp} className="w-[92px] h-[31px]" alt="Arrow" />
          </button>
        </div>

        <p className="max-md:hidden text-white">OR</p>

        <div className="flex items-center gap-[18px] max-md:flex-col max-md:gap-2">
          <p className="max-md:text-center text-white">CREATE AN ACCOUNT</p>
          <button
            type="button"
            onClick={openSignUp}
            className="w-[92px] h-[31px] m-0 hover:cursor-pointer"
          >
            <img src={arrowBtnSignUp} className="w-[92px] h-[31px]" alt="Arrow" />
          </button>
        </div>
      </div>
    </main>
  );
};

export default ForgotPassword;