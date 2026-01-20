import { HashRouter, Routes, Route } from "react-router-dom";
import { AlertProvider } from "@/contexts/AlertContext";
import Alert from "@/components/Alert/Alert";
import LoginPage from "@/pages/login.page";
import RegistrationPage from "@/pages/registration.page";
import MainPage from "@/pages/main.page";
import ResetPasswordPage from "./pages/reset-password.page";
import ForgotPasswordPage from "./pages/forgot-password.page";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <AlertProvider>
      <HashRouter>
        <Alert />
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <MainPage />
              </ProtectedRoute>
            }
          />
          <Route path="/sign-in" element={<LoginPage />} />
          <Route path="/sign-up" element={<RegistrationPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/reset-password/:email/:token" element={<ResetPasswordPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        </Routes>
      </HashRouter>
    </AlertProvider>
  );
}

export default App;
