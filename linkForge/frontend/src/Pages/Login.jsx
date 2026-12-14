import { Link } from "react-router-dom"

function Login() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-[#F9F8FF] px-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md space-y-5">
        <h1 className="font-bold text-3xl text-center text-[#17172E] mt-1.5 mb-1.5">WelCome Back</h1>
        <div>
          <h3 className="text-sm font-semibold text-[#17172E] mb-2 mt-1.5">Enter Your Email</h3>
          <input className="w-full px-4 py-3 border-[#D1D5DB] rounded-2xl bg-[#F9F8FF] text-[#17172E] focus:border-[#6C3BFF] outline-none mb-2" type="Email" placeholder="Enter Your Email" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-[#17172E] mb-2 mt-1.5">Enter Your PassWord</h3>
          <input className="w-full px-4 py-3 border-[#D1D5DB] rounded-2xl bg-[#F9F8FF] text-[#17172E] focus:border-[#6C3BFF] outline-none mb-2" type="Password" placeholder="Enter Your Password" />
        </div>
        <button className="w-full bg-[#6C3BFF] text-white font-semibold py-3 rounded-2xl hover:bg-[#5525DB] transition-colors cursor-pointer">Login</button>
        <p className="text-sm text-[#6B7280] text-center mt-4">
          Don't have an account?{" "}
          <Link
            className="text-[#6C3BFF] font-semibold hover:underline"
            to="/signup"
          >
            Sign up
          </Link>
        </p>
      </div>
    </section>
  )
}

export default Login