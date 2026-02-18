import { useNavigate, Link } from "react-router-dom";
import { useAlert } from "@/contexts/AlertContext";
import { useAppDispatch, useAppSelector } from "@/api/hooks";
import { loginUser } from "@/actions/authAction";
import { clearError } from "@/slices/authSlice";
import { resetForm } from "@/slices/formSlice";
import { validateEmail, validatePassword } from "@/utils/formValidation";
import FormInputField from "@/components/InputField/FormInputField";
import { useBackgroundImage } from "@/hooks/useBackgroundImage";

import smile from "../../assets/images/520464@2x.png";
import mail from "../../assets/images/482947.svg";
import lock from "../../assets/images/2886699.svg";
import arrowBtnSignUp from "../../assets/images/arrowBtnLoginTransparent.svg";
import NextButton from "../Button/NextButton";

const SIGNUP_URL = import.meta.env.VITE_SIGNUP_URL;
const Login: React.FC = () => {
  const navigate = useNavigate();
  const { showAlert } = useAlert();
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.auth);
  const { bgImage } = useBackgroundImage();

  const email = useAppSelector((state) => state.form.forms.login?.email);
  const password = useAppSelector((state) => state.form.forms.login?.password);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const emailValue = typeof email === "string" ? email : "";
    const passwordValue = typeof password === "string" ? password : "";

    if (!emailValue.trim()) {
      showAlert("Email is required", true, true);
      return;
    }

    const emailError = validateEmail(emailValue);
    if (emailError) {
      showAlert(
        "Oops! Email misfire!😅 Please double-check and try once more for a valid email. 📧🔁",
        true,
        true
      );
      return;
    }

    if (!passwordValue.trim()) {
      showAlert("Password is required", true, true);
      return;
    }

    const passwordError = validatePassword(passwordValue);
    if (passwordError) {
      showAlert("Uh-oh! Looks like the email or password is off. Give it another try!", true, true);
      return;
    }

    dispatch(clearError());

    try {
      const resultAction = await dispatch(
        loginUser({ email: emailValue.toLowerCase(), password: passwordValue })
      );

      if (loginUser.fulfilled.match(resultAction)) {
        dispatch(resetForm("login"));
        navigate("/");
      } else if (loginUser.rejected.match(resultAction)) {
        showAlert(
          "Uh-oh! Looks like the email or password is off. Give it another try!",
          true,
          true
        );
      }
    } catch (err) {
      console.error(err);
      showAlert("An unexpected error occurred. Please try again.", true, true);
    }
  };

  return (
    <main
      className="fixed w-full h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      <div className="bg-overlay" />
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

          <h2 className="m-0 text-center font-canela text-[4rem] leading-[4rem] font-light text-white text-shadow-md max-md:text-[60px]">
            Login
          </h2>

          <form
            noValidate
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
              autoComplete="email"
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

            <NextButton type="submit" loading={loading} disabled={loading} />
          </form>

          <div className="text-center">
            <Link
              to="/forgot-password"
              id="forgotPassBtn"
              className="relative cursor-pointer text-white font-semibold tracking-widest text-xs hover:underline inline-block max-md:text-[11px]"
              style={{ textShadow: "0px 4px 7px rgba(0, 0, 0, 0.43)" }}
            >
              FORGOT PASSWORD
            </Link>
          </div>
        </div>
      </section>

      <div
        className="fixed left-1/2 transform -translate-x-1/2 bottom-8 flex items-center justify-center gap-5 text-xs tracking-widest font-semibold text-white z-10 max-md:flex-col max-md:gap-3 max-md:bottom-6 max-md:w-[90vw]"
        style={{ textShadow: "0px 4px 7px rgba(0, 0, 0, 0.6)" }}
      >
        <p className="max-md:text-center max-md:text-[11px] max-md:mb-1">
          {"DON'T"} HAVE AN ACCOUNT?
        </p>
        <div className="flex items-center gap-5 max-md:flex-row max-md:gap-3">
          <p className="max-md:text-[11px]">CREATE AN ACCOUNT</p>
          <button
            onClick={() => {
              window.location.href = SIGNUP_URL;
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
