import React, { useState } from "react";

const AuthPage = () => {
  // false = Sign In  |  true = Sign Up
  const [isSignUp, setIsSignUp] = useState(false);

  // form fields (you can add validation or send to backend)
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSignUp) {
      console.log("Sign Up Data:", form);
    } else {
      console.log("Sign In Data:", {
        email: form.email,
        password: form.password,
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 flex-col">
      <h1 className="mb-12 font-extrabold text-4xl link-primary ">Connect with Developers</h1>
      <div className="w-full max-w-md p-8 shadow-xl rounded-xl bg-base-100">
        <h2 className="text-2xl font-bold text-center mb-6">
          {isSignUp ? "Create an Account" : "Welcome Back"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignUp && (
            <div>
              <label className="label">
                <span className="label-text">Name</span>
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="input input-bordered w-full"
                placeholder="Your Name"
                required
              />
            </div>
          )}

          <div>
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="input input-bordered w-full"
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label className="label">
              <span className="label-text">Password</span>
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="input input-bordered w-full"
              placeholder="********"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-full mt-4">
            {isSignUp ? "Sign Up" : "Sign In"}
          </button>
        </form>

        <p className="text-center mt-6">
          {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
          <button
            type="button"
            onClick={() => setIsSignUp((prev) => !prev)}
            className="link link-primary"
          >
            {isSignUp ? "Sign In" : "Sign Up"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthPage;
