import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Spinner from "./Spinner";


const Feed = () => {
  const navigate = useNavigate();
  const user = useSelector((state) => state.user.userInfo);
  const loading = useSelector((state) => state.user.loading);
  

  // useEffect(() => {
  //   if (!user) {
  //     // Redirect to login or home if user is not logged in
  //     navigate("/login", { replace: true });
  //   }
  // }, [user, navigate]);

  useEffect(() => {
    if (!loading && !user) {
      // Redirect only if loading is done AND user is null
      navigate("/login", { replace: true });
    }
  }, [user, loading, navigate]);

  // Optional: show nothing while redirecting
  if (loading) return <Spinner />; // don’t redirect until loading is false

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">Welcome </h1>
      <p>Hello, {user.displayName || user.email}</p>
      {/* Your main content here */}
    </div>
  );
};

export default Feed;
