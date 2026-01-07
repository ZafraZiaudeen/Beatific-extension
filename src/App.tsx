import { BrowserRouter, Routes, Route } from "react-router-dom"
import { AlertProvider } from "@/contexts/AlertContext"
import Alert from "@/components/Alert/Alert"
import LoginPage from "@/pages/login.page"
import RegistrationPage from "@/pages/registration.page"
import MainPage from "@/pages/main.page"

function App() {
  return (
    <AlertProvider>
      <BrowserRouter>
        <Alert />
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/sign-in" element={<LoginPage />} />
          <Route path="/sign-up" element={<RegistrationPage />} />
        </Routes>
      </BrowserRouter>
    </AlertProvider>
  )
}

export default App