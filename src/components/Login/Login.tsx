import { useState } from "react";
import { useAlert } from "@/contexts/AlertContext";
import { validateEmail } from "@/utils/validation";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { loginUser, clearError } from "@/store/slices/authSlice";
import InputField from "@/components/InputField/InputField";

import smile from "../../assets/images/smile.png";
import mail from "../../assets/images/482947.svg";
import lock from "../../assets/images/2886699.svg";
import arrowBtnSignUp from "../../assets/images/arrowBtnLoginTransparent.svg";
import arrowForward from "../../assets/images/arrowOnly.svg";
import veniceBackground from "../../assets/images/venice-background.jpg";

interface LoginProps {
  onForgotPasswordClick?: () => void;
}

const Login: React.FC<LoginProps> = ({
  onForgotPasswordClick = () => {},
}) => {
  const { showAlert } = useAlert();
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.auth);
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Validation
    if (!email.trim()) {
      showAlert("Email is required", true, true);
      return;
    }
    
    if (!validateEmail(email)) {
      showAlert("Please enter a valid email address", true, true);
      return;
    }
    
    if (!password.trim()) {
      showAlert("Password is required", true, true);
      return;
    }
    
    if (password.length < 6) {
      showAlert("Password must be at least 6 characters long", true, true);
      return;
    }
    
    // Clear any previous errors
    dispatch(clearError());
    
    // Dispatch login thunk action
    try {
      const resultAction = await dispatch(loginUser({ email, password }));
      
      if (loginUser.fulfilled.match(resultAction)) {
        // Login successful
        showAlert(`Login successful! Welcome back, ${resultAction.payload.user.email} 🎉`, false, false);
        console.log("Login successful:", resultAction.payload);
        
        // You can redirect here if needed
        // navigate("/dashboard");
      } else if (loginUser.rejected.match(resultAction)) {
        // Login failed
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
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/20 z-0" />
      <section className="relative z-10 mt-8 max-md:mt-4 text-black max-w-[90vw] mx-auto">
        <div className="min-h-[445px] max-md:min-h-0">
          {/* Emoji section */}
          <div className="flex justify-center mb-6">
            <img
              width={68}
              height={68}
              src={smile}
              className="w-[68px] h-[68px] object-contain"
              alt="Smiling face"
            />
          </div>

          {/* Greeting */}
          <h1 
            className="font-quicksand text-2xl mb-[16.5px] mt-[24.5px] text-center tracking-normal text-white"
            style={{ textShadow: "0px 4px 10px rgba(0, 0, 0, 0.5)" }}
          >
            Hi Amazing!
          </h1>

          {/* Form title */}
          <h2 
            className="font-canela-light text-8xl leading-[80px] m-0 text-center font-light text-white"
            style={{ textShadow: "0px 4px 10px rgba(0, 0, 0, 0.5)" }}
          >
            Login
          </h2>

          {/* Login form */}
          <form 
            className="relative flex gap-6 items-center justify-center min-h-[80px] mt-[42px] mb-[42px] max-md:flex-col max-md:gap-4 max-md:items-center max-md:mt-8 max-md:mb-8" 
            onSubmit={handleSubmit}
          >
            <InputField
              type="email"
              icon={mail}
              iconAlt="mail icon"
              iconClassName="w-[15.16px] h-[11.38px]"
              placeholder="email"
              value={email}
              onChange={setEmail}
              name="email"
              id="email"
            />

            <InputField
              type="password"
              icon={lock}
              iconAlt="lock icon"
              iconClassName="w-[13.36px] h-[17.76px]"
              placeholder="password"
              value={password}
              onChange={setPassword}
              name="password"
              id="password"
            />

            {/* Submit button - positioned to the right of password field */}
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

          {/* Forgot password link */}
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

      {/* Footer links */}
      <div
        className="fixed left-1/2 transform -translate-x-1/2 bottom-8 flex items-center justify-center gap-5 text-xs tracking-widest font-semibold text-white z-10 max-md:flex-col max-md:gap-3 max-md:bottom-6 max-md:w-[90vw]"
        style={{ textShadow: "0px 4px 7px rgba(0, 0, 0, 0.6)" }}
      >
        <p className="max-md:text-center max-md:text-[11px] max-md:mb-1">{"DON'T"} HAVE AN ACCOUNT?</p>
        <div className="flex items-center gap-5 max-md:flex-row max-md:gap-3">
          <p className="max-md:text-[11px]">CREATE AN ACCOUNT</p>
          <button
            onClick={() => {
              window.location.href = "";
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
