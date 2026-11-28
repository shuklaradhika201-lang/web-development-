const Navbar = () => {
    return (
        <nav className="px-5 py-5">
            <div className="flex items-center justify-between w-full px-5 py-5 gap-4 bg-[#FFFFFF] rounded-2xl ">
                <div>
                    <h1>LinkForge</h1>
                </div>
                <div className=" flex items-center justify-center gap-10">
                    <a href="">Home</a>
                    <a href="">Shorten URL</a>
                    <a href="">Features</a>
                    <a href="">About Us</a>
                    <a href="">Login</a>
                    <a href="">SignUp</a>
                </div>
            </div>
        </nav>
    )
}

export default Navbar