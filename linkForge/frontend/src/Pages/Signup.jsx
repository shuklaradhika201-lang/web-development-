const Signup = () => {
  return (
    <section>
      <h1>Create Your Account</h1>
      <div>
        <h3>Enter Your Name</h3>
        <input type="text"  placeholder="enter your full name"/>
      </div>
      <div>
        <h3>Enter Your Email</h3>
        <input type="email" placeholder="enter your email here" />
      </div>
      <div>
        <h3>Password</h3>
        <input type="password" placeholder="Enter Password" />
        <h3>Confirm Password</h3>
        <input type="password" placeholder="Confirm Password" />
      </div>
      <button>Create Account</button>
      <button>Login</button>
    </section>
  )
}

export default Signup