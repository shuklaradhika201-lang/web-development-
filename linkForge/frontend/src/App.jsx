import { BrowserRouter, Route, Routes } from "react-router-dom";

import Home from "./pages/home";
import Login from "./pages/login";
import Signup from "./Pages/Signup";

function App(){
  return(
    <BrowserRouter>
        <div className=  "w-full min-h-screen bg-[#F9F8FF]">
          <Routes>
            <Route path="/" element={<Home />}/>
            <Route path="/login" element={<Login />}/>
            <Route path="/signup" element={<Signup/>} />
        </Routes>
        </div>
    </BrowserRouter>
  )
}

export default App