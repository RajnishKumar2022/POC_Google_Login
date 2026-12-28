import LandingPage from './components/LandingPage.jsx'
import { BrowserRouter, Routes, Route } from "react-router";
import SignUp from "./components/SignUp.jsx"
function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/register' element={  <SignUp />} />
      </Routes>
    </>
  )
}

export default App
