import { useState, useRef } from "react";
import { useAlert } from "@/contexts/AlertContext";

import smile from "../../assets/images/smile.png";
import mail from "../../assets/images/482947.svg";
import lock from "../../assets/images/2886699.svg";
import arrowBtnSignUp from "../../assets/images/arrowBtnLoginTransparent.svg";
import arrowForward from "../../assets/images/arrowOnly.svg";
import eyeOpen from "../../assets/images/eyeOpen.svg";
import eyeClosed from "../../assets/images/eyeClosed.svg";
import veniceBackground from "../../assets/images/venice-background.jpg";

interface LoginProps {
  onForgotPasswordClick?: () => void;
}

const Login: React.FC<LoginProps> = ({
  onForgotPasswordClick = () => {},
}) => {
  const emailRef = useRef<HTMLInputElement>(null);
  const { showAlert } = useAlert();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);

  const handleClick = () => {
    setPasswordVisible(!passwordVisible);
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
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
    
    // Success case (for demo)
    showAlert("Login successful! Welcome back 🎉", false, false);
    console.log("Login attempt:", { email, password });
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
      <section className="relative z-10 mt-12 max-md:mt-6 text-black">
        <div className="min-h-[445px]">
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
            className="relative flex gap-6 items-center justify-center min-h-[80px] mt-[42px] mb-[30px] max-md:flex-col max-md:gap-6 max-md:items-center" 
            onSubmit={handleSubmit}
          >
            {/* Email input wrapper */}
            <div className="border-2 border-transparent rounded-full p-0.5 transition-colors duration-300 relative max-md:w-full">
              <div className="gradient-border p-0.5 flex justify-center items-center rounded-full">
                <div className="w-[315px] h-[49px] border border-white bg-white rounded-full text-lg flex items-center relative max-md:w-full">
                  <span className="w-[50px] bg-gray-100 pl-2.5 pr-2.5 h-full rounded-l-full flex justify-center items-center min-w-[50px] max-md:min-w-[50px]">
                    <img src={mail} className="w-[15.16px] h-[11.38px]" alt="mail icon" />
                  </span>
                  <input
                    ref={emailRef}
                    className="border-none h-full ml-3 text-lg outline-none bg-transparent flex-1 px-0 max-md:ml-0 max-md:pl-3 overflow-hidden text-ellipsis whitespace-nowrap pr-3"
                    type="text"
                    name="email"
                    id="email"
                    placeholder="email"
                    onChange={(e) => setEmail(e.target.value)}
                    value={email}
                  />
                </div>
              </div>
            </div>

            {/* Password input wrapper */}
            <div className="border-2 border-transparent rounded-full p-0.5 transition-colors duration-300 relative max-md:w-full">
              <div className="gradient-border p-0.5 flex justify-center items-center rounded-full">
                <div className="w-[315px] h-[49px] border border-white bg-white rounded-full text-lg flex items-center relative max-md:w-full">
                  <span className="w-[50px] bg-gray-100 pl-2.5 pr-2.5 h-full rounded-l-full flex justify-center items-center min-w-[50px] max-md:min-w-[50px]">
                    <img src={lock} alt="lock icon" className="w-[13.36px] h-[17.76px]" />
                  </span>
                  <input
                    type={passwordVisible ? "text" : "password"}
                    name="password"
                    id="password"
                    placeholder="password"
                    className="border-none h-full ml-3 text-lg outline-none bg-transparent flex-1 px-0 max-md:ml-0 max-md:pl-3 overflow-hidden text-ellipsis whitespace-nowrap"
                    onChange={(e) => setPassword(e.target.value)}
                    value={password}
                  />

                  <span
                    className="flex justify-center items-center h-full cursor-pointer ml-2.5 mr-3 max-md:ml-0 max-md:pr-3"
                    onClick={handleClick}
                  >
                    {passwordVisible ? (
                      <img src={eyeOpen} className="w-[30px] h-[22px] cursor-pointer" alt="eye open" />
                    ) : (
                      <img src={eyeClosed} className="w-[30px] h-[22px] cursor-pointer" alt="eye closed" />
                    )}
                  </span>
                </div>
              </div>
            </div>

            {/* Submit button - positioned to the right of password field */}
            <button
              type="submit"
              className="w-20 h-20 border-2 border-white rounded-full transition-colors duration-300 ease-in-out hover:bg-[#55b72e] flex items-center justify-center cursor-pointer max-md:w-[70px] max-md:h-[70px] max-md:static max-md:ml-0 max-md:mt-2"
              style={{
                boxShadow: "0px 4px 36px 0px rgba(53, 54, 54, 0.45)",
              }}
            >
              <img
                src={arrowForward}
                className="ml-[-23px] mb-[-4px] max-md:ml-[-20px] max-md:mb-[-3px] max-md:scale-90"
                alt="Arrow"
              />
            </button>
          </form>

          {/* Forgot password link */}
          <button
            onClick={onForgotPasswordClick}
            id="forgotPassBtn"
            className="relative cursor-pointer mt-5 text-white font-semibold tracking-widest text-xs hover:underline block mx-auto max-md:mt-0 max-md:mb-[200px]"
            style={{ textShadow: "0px 4px 7px rgba(0, 0, 0, 0.43)" }}
          >
            FORGOT PASSWORD
          </button>
        </div>
      </section>

      {/* Footer links */}
      <div
        className="gap-5 fixed m-auto w-screen flex items-center justify-center bottom-5 text-xs tracking-widest font-semibold text-white max-md:w-[90vw] max-md:flex-col max-md:left-1/2 max-md:transform max-md:-translate-x-1/2 max-md:bottom-5 z-10"
        style={{ textShadow: "0px 4px 7px rgba(0, 0, 0, 0.6)" }}
      >
        <p className="max-md:w-full max-md:text-[10px]">{"DON'T"} HAVE AN ACCOUNT?</p>
        <div className="flex items-center gap-5 max-md:flex-col max-md:w-full">
          <p className="max-md:text-[10px]">CREATE AN ACCOUNT</p>
          <button
            onClick={() => {
              window.location.href = "";
            }}
            className="w-[89px] h-[30px] rounded-full flex justify-center items-center transition-colors duration-300 ease-in-out hover:bg-[#55b72e] hover:cursor-pointer"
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
