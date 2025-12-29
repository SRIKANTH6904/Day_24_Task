import { Route, Routes } from "react-router-dom"
import NavBar from "./Components/NavBar"
import UseEffect from "./Components/UseEffect"
import Timer from "./Components/Timer"
import FormHandling from "./Components/FormHandling"

const App = () => {
  return (
    <>
    <div>
    <NavBar/> 
    </div>

    <Routes>
      <Route path="/" element={<UseEffect/>}/>
      <Route path="timer" element={<Timer/>}/>
      <Route path="formhandling" element={<FormHandling/>}/>
    </Routes>
    </>
  )
}

export default App
