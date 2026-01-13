import { HashRouter, Routes, Route } from "react-router-dom"
import { AlertProvider } from "@/contexts/AlertContext"
import Alert from "@/components/Alert/Alert"
import LoginPage from "@/pages/login.page"
import RegistrationPage from "@/pages/registration.page"
import MainPage from "@/pages/main.page"

function App() {
  return (
    <AlertProvider>
      <HashRouter>
        <Alert />
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/sign-in" element={<LoginPage />} />
          <Route path="/sign-up" element={<RegistrationPage />} />
        </Routes>
      </HashRouter>
    </AlertProvider>
  )
}

export default App