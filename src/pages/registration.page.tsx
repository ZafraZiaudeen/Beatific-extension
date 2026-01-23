import { useEffect } from "react";

const SIGNUP_URL = import.meta.env.VITE_SIGNUP_URL;

const RegistrationPage: React.FC = () => {
  useEffect(() => {
    window.location.href = SIGNUP_URL;
  }, []);

  return (
    <div className="fixed w-full h-screen flex items-center justify-center bg-black">
      <p className="text-white text-xl">Redirecting to signup page...</p>
    </div>
  );
};

export default RegistrationPage;
