import React, { useState ,useEffect} from "react";
import { useDispatch, useSelector } from "react-redux";
import {auth} from "../firebase"
import { setUser } from "../store/userSlice";
import { signUp, signIn } from "../services/authService";
import { useNavigate } from "react-router-dom";
import validate from "../services/validate";

const AuthPage = () => {
  // false = Sign In  |  true = Sign Up
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState({});

  const reduxUser = useSelector((state) => state.user.userInfo);

  // useEffect(() => {
  //   if (reduxUser || auth.currentUser) {
  //     navigate("/feed" , {replace:true});
  //   }
  // }, [reduxUser, navigate]);

  // Sometimes, auth.currentUser might exist but Redux doesn’t have the user yet. You can sync it like this in useEffect:

  useEffect(() => {
    if (!reduxUser && auth.currentUser) {
      dispatch(
        setUser({
          uid: auth.currentUser.uid,
          email: auth.currentUser.email,
          displayName: auth.currentUser.displayName || "",
          photoURL: auth.currentUser.photoURL || "",
        })
      );
      navigate("/feed", { replace: true });
    } else if (reduxUser) {
      navigate("/feed", { replace: true });
    }
  }, [reduxUser, dispatch, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // keep all previous form values
  // update the specific input dynamically

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = validate(form); // form is {email, password}
    if (Object.keys(errors).length > 0) {
      setError(errors); // state that stores error messages
      return; // stop submit if invalid
    }

    try {
      const user = isSignUp
        ? await signUp(form)
        : await signIn({ email: form.email, password: form.password });

      dispatch(
        setUser({
          uid: user.uid,
          email: user.email,
          displayName: user.displayName || form.name,
          photoURL: user.photoURL || "",
        })
      );
      navigate("/feed", { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 flex-col">
      <h1 className="mb-12 font-extrabold text-4xl link-primary ">
        Connect with Developers
      </h1>

      <div className="w-full max-w-md p-8 shadow-xl rounded-xl bg-base-100">
        <h2 className="text-2xl font-bold text-center mb-6">
          {isSignUp ? "Create an Account" : "Welcome Back"}
        </h2>
        {error.email && <p className="text-red-500">{error.email}</p>}
        {error.password && <p className="text-red-500">{error.password}</p>}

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
