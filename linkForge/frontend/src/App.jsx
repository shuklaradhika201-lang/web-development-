import { BrowserRouter, Route, Routes } from "react-router-dom";

import Home from "./pages/home";
import Login from "./pages/login";

function App(){
  return(
    <BrowserRouter>
        <div className=  "w-full min-h-screen bg-[#F9F8FF]">
          <Routes>
            <Route path="/" element={<Home />}/>
            <Route path="/login" element={<Login />}/>
        </Routes>
        </div>
    </BrowserRouter>
  )
}

export default App