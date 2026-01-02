import Login from "../components/Login/Login";

const LoginPage: React.FC = () => {
  const handleForgotPasswordClick = () => {
    // Navigate to forgot password or show forgot password modal
    console.log("Forgot password clicked");
  };

  return <Login onForgotPasswordClick={handleForgotPasswordClick} />;
};

export default LoginPage;
