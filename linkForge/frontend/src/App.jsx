import { BrowserRouter, Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import Dashboard from "./Pages/Dashboard";

function App(){
  return(
    <BrowserRouter>
        <div className=  "w-full min-h-screen bg-[#F9F8FF]">
          <Routes>
            <Route path="/" element={<Home />}/>
            <Route path="/login" element={<Login />}/>
            <Route path="/signup" element={<Signup/>} />
            <Route path="/dashboard" element={<Dashboard/>}/>
        </Routes>
        </div>
    </BrowserRouter>
  )
}

export default App