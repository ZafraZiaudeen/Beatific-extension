import { BrowserRouter, Routes, Route } from "react-router-dom"
import { AlertProvider } from "@/contexts/AlertContext"
import Alert from "@/components/Alert/Alert"
import LoginPage from "@/pages/login.page"

function App() {
  return (
    <AlertProvider>
      <BrowserRouter>
        <Alert />
        <Routes>
          <Route path="/sign-in" element={<LoginPage />} />
        </Routes>
      </BrowserRouter>
    </AlertProvider>
  )
}

export default App