import { useNavigate } from "react-router-dom";
import { useAlert } from "@/contexts/AlertContext";
import { useAppDispatch, useAppSelector } from "@/api/hooks";
import { loginUser } from "@/actions/authAction";
import { clearError } from "@/api/slices/authSlice";
import { resetForm } from "@/api/slices/formSlice";
import { validateEmail, validatePassword } from "@/utils/formValidation";
import FormInputField from "@/components/InputField/FormInputField";

import smile from "../../assets/images/520464@2x.png";
import mail from "../../assets/images/482947.svg";
import lock from "../../assets/images/2886699.svg";
import arrowBtnSignUp from "../../assets/images/arrowBtnLoginTransparent.svg";
import arrowForward from "../../assets/images/arrowOnly.svg";
import veniceBackground from "../../assets/images/venice-background.jpg";

interface LoginProps {
  onForgotPasswordClick?: () => void;
}

const Login: React.FC<LoginProps> = ({
  onForgotPasswordClick = () => { },
}) => {
  const navigate = useNavigate();
  const { showAlert } = useAlert();
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.auth);

  // Get form values from Redux
  const email = useAppSelector((state) => state.form.forms.login?.email);
  const password = useAppSelector((state) => state.form.forms.login?.password);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const emailValue = typeof email === 'string' ? email : '';
    const passwordValue = typeof password === 'string' ? password : '';

    if (!emailValue.trim()) {
      showAlert("Email is required", true, true);
      return;
    }

    const emailError = validateEmail(emailValue);
    if (emailError) {
      showAlert(emailError, true, true);
      return;
    }

    if (!passwordValue.trim()) {
      showAlert("Password is required", true, true);
      return;
    }

    const passwordError = validatePassword(passwordValue);
    if (passwordError) {
      showAlert(passwordError, true, true);
      return;
    }

    dispatch(clearError());

    try {
      const resultAction = await dispatch(loginUser({ email: emailValue, password: passwordValue }));

      if (loginUser.fulfilled.match(resultAction)) {
        showAlert(`Login successful! Welcome back, ${resultAction.payload.user.email} 🎉`, false, false);
        console.log("Login successful:", resultAction.payload);

        dispatch(resetForm('login'));

        navigate("/");
      } else if (loginUser.rejected.match(resultAction)) {
        const errorMessage = resultAction.payload?.message || "Login failed. Please try again.";
        showAlert(errorMessage, true, true);
        console.error("Login failed:", resultAction.payload);
      }
    } catch (err) {
      showAlert("An unexpected error occurred. Please try again.", true, true);
      console.error("Login error:", err);
    }
  };

  return (
    <main
      className="fixed w-full h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${veniceBackground})`,
      }}
    >
      <div className="absolute inset-0 bg-black/20 z-0" />
      <section className="relative z-10 mt-8 max-md:mt-4 text-black max-w-[90vw] mx-auto">
        <div className="min-h-[445px] max-md:min-h-0">
          <div className="flex justify-center mb-6">
            <img
              width={68}
              height={68}
              src={smile}
              className="w-[68px] h-[68px] object-contain"
              alt="Smiling face"
            />
          </div>

          <h1
            className="font-quicksand text-2xl mb-[16.5px] mt-[24.5px] text-center tracking-normal text-white"
            style={{ textShadow: "0px 4px 10px rgba(0, 0, 0, 0.5)" }}
          >
            Hi Amazing!
          </h1>

          <h2
            className="font-canela-light text-8xl leading-[80px] m-0 text-center font-light text-white"
            style={{ textShadow: "0px 4px 10px rgba(0, 0, 0, 0.5)" }}
          >
            Login
          </h2>

          <form
            className="relative flex gap-6 items-center justify-center min-h-[80px] mt-[42px] mb-[42px] max-md:flex-col max-md:gap-4 max-md:items-center max-md:mt-8 max-md:mb-8"
            onSubmit={handleSubmit}
          >
            <FormInputField
              form="login"
              name="email"
              type="email"
              icon={mail}
              iconAlt="mail icon"
              iconClassName="w-[15.16px] h-[11.38px]"
              placeholder="email"
              validate={validateEmail}
              id="email"
            />

            <FormInputField
              form="login"
              name="password"
              type="password"
              icon={lock}
              iconAlt="lock icon"
              iconClassName="w-[13.36px] h-[17.76px]"
              placeholder="password"
              validate={validatePassword}
              id="password"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-20 h-20 border-2 border-white rounded-full transition-colors duration-300 ease-in-out hover:bg-[#55b72e] flex items-center justify-center cursor-pointer max-md:w-[70px] max-md:h-[70px] max-md:mt-0 disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
              style={{
                boxShadow: "0px 4px 36px 0px rgba(53, 54, 54, 0.45)",
              }}
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin max-md:w-5 max-md:h-5" />
              ) : (
                <img
                  src={arrowForward}
                  className="ml-[-27px] mb-[-4px] max-md:ml-[-18px] max-md:mb-[-3px] max-md:w-[50px]"
                  alt="Arrow"
                />
              )}
            </button>
          </form>

          <div className="text-center">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onForgotPasswordClick();
              }}
              id="forgotPassBtn"
              className="relative cursor-pointer text-white font-semibold tracking-widest text-xs hover:underline inline-block max-md:text-[11px]"
              style={{ textShadow: "0px 4px 7px rgba(0, 0, 0, 0.43)" }}
            >
              FORGOT PASSWORD
            </a>
          </div>
        </div>
      </section>

      <div
        className="fixed left-1/2 transform -translate-x-1/2 bottom-8 flex items-center justify-center gap-5 text-xs tracking-widest font-semibold text-white z-10 max-md:flex-col max-md:gap-3 max-md:bottom-6 max-md:w-[90vw]"
        style={{ textShadow: "0px 4px 7px rgba(0, 0, 0, 0.6)" }}
      >
        <p className="max-md:text-center max-md:text-[11px] max-md:mb-1">{"DON'T"} HAVE AN ACCOUNT?</p>
        <div className="flex items-center gap-5 max-md:flex-row max-md:gap-3">
          <p className="max-md:text-[11px]">CREATE AN ACCOUNT</p>
          <button
            onClick={() => {
              window.location.href = "/sign-up";
            }}
            className="w-[89px] h-[30px] rounded-full flex justify-center items-center transition-colors duration-300 ease-in-out hover:bg-[#55b72e] hover:cursor-pointer flex-shrink-0"
            style={{
              boxShadow: "0px 4px 36px 0px rgba(53, 54, 54, 0.45)",
            }}
          >
            <img src={arrowBtnSignUp} className="h-[31px] w-[92px]" alt="Arrow" />
          </button>
        </div>
      </div>
    </main>
  );
};

export default Login;
