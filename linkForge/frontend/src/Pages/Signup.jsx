const Signup = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-[#F9F8FF] px-4">
      <div>
        <h1 className="font-bold text-3xl text-center text-[#17172E] mt-1.5 mb-1.5">Create Your Account</h1>
        <div>
          <h3 className="text-sm font-semibold text-[#17172E] mb-2 mt-1.5">Enter Your Name</h3>
          <input className="w-full px-4 py-3 border-[#D1D5DB] rounded-2xl bg-white text-[#17172E] focus:border-[#6C3BFF] outline-none mb-2" type="text" placeholder="enter your full name" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-[#17172E] mb-2 mt-1.5">Enter Your Email</h3>
          <input className="w-full px-4 py-3 border-[#D1D5DB] rounded-2xl bg-white text-[#17172E] focus:border-[#6C3BFF] outline-none"  type="email" placeholder="enter your email here" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-[#17172E] mb-2 mt-1.5">Password</h3>
          <input className="w-full px-4 py-3 border-[#D1D5DB] rounded-2xl bg-white text-[#17172E] focus:border-[#6C3BFF] outline-none mb-2"  type="password" placeholder="Enter Password" />
          <h3 className="text-sm font-semibold text-[#17172E] mb-2">Confirm Password</h3>
          <input className="w-full px-4 py-3 border-[#D1D5DB] rounded-2xl bg-white text-[#17172E] focus:border-[#6C3BFF] outline-none mb-2"  type="password" placeholder="Confirm Password" />
        </div>
        <button className="w-full bg-[#6C3BFF] text-white font-semibold py-3 rounded-2xl hover:bg-[#5525DB] transition-colors cursor-pointer">Create Account</button>
        <button className="w-full bg-[#6C3BFF] text-white font-semibold py-3 rounded-2xl hover:bg-[#5525DB] transition-colors cursor-pointer mt-2">Login</button>
      </div>
    </section>
  )
}

export default Signup