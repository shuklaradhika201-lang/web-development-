import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <nav className="px-5 py-5">
            <div className="flex items-center justify-between w-full px-5 py-5 gap-4 bg-[#FFFFFF] rounded-2xl ">
                <div>
                    <h1>LinkForge</h1>
                </div>
                <div className=" flex items-center justify-center gap-10">
                    <a href="#home">Home</a>
                    <a href="#shorten">Shorten URL</a>
                    <a href="#features">Features</a>
                    <a href="#about">About Us</a>
                    <Link to="/login"> Login</Link>
                    <Link to="/signup">SignUp</Link>
                </div>
            </div>
        </nav>
    )
}

export default Navbar