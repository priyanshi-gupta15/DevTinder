// import React from 'react'
// import { Link } from 'react-router-dom';
// import { clearUser } from "../store/userSlice";
// import { useSelector, useDispatch } from "react-redux";
// const Header = () => {

//   const { isLoggedIn } = useSelector((state) => state.user);
//   const dispatch = useDispatch();

//   return (
//     <div className="navbar bg-base-300 shadow-sm">
//       <div className="flex-1">
//         <a className="btn btn-ghost text-xl">🧑‍💻DevTinder</a>
//       </div>
//       <div className="flex gap-2 mx-8">
//         {isLoggedIn ? (
//           <div className="dropdown dropdown-end">
//             <div
//               tabIndex={0}
//               role="button"
//               className="btn btn-ghost btn-circle avatar"
//             >
//               <div className="w-10 rounded-full">
//                 <img
//                   alt="Tailwind CSS Navbar component"
//                   src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
//                 />
//               </div>
//             </div>
//             <ul
//               tabIndex={0}
//               className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
//             >
//               <li>
//                 <a className="justify-between">
//                   Profile
//                   <span className="badge">New</span>
//                 </a>
//               </li>
//               <li>
//                 <a>Settings</a>
//               </li>
//               <li>
//                 <Link onClick={() => dispatch(clearUser())}>Logout</Link>
//               </li>
//             </ul>
//           </div>
//         ) : (
//           <div>
//             <Link to="/login" className="btn btn-primary">
//               Get Started
//             </Link>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Header


import React from "react";
import { Link, //useLocation //
  // 
} from "react-router-dom";
import { clearUser } from "../store/userSlice";
import { useSelector, useDispatch } from "react-redux";
import { logOut } from "../services/authService";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const dispatch = useDispatch();
  // const location = useLocation();
  const navigate = useNavigate();


  // get the actual user object instead of only isLoggedIn
  const user = useSelector((state) => state.user.userInfo);

  const handleLogout = async () => {
    try {
      await logOut(auth); // Sign out from Firebase
      dispatch(clearUser()); // Clear Redux user state
      navigate("/", { replace: true }); // Redirect to home page
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };


  // ✅ Show profile menu only if user exists AND the path is /main
  // const showProfile = user?.uid && location.pathname === "/mainpage";

  // console.log(showProfile);
  

  return (
    <div className="navbar bg-base-300 shadow-sm">
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost text-xl">
          🧑‍💻DevTinder
        </Link>
      </div>

      <div className="flex gap-2 mx-8">
        {user ? (
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full">
                <img
                  alt="User avatar"
                  src={
                    user?.photoURL ||
                    "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                  }
                />
              </div>
            </div>

            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <span className="justify-between">
                  Profile
                  <span className="badge">New</span>
                </span>
              </li>
              <li>
                <span>Settings</span>
              </li>
              <li>
                <button
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </li>
            </ul>
          </div>
        ) : (
          <Link to="/login" className="btn btn-primary">
              Log in
          </Link>
        )}
      </div>
    </div>
  );
};

export default Header;
