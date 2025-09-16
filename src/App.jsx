// // src/App.jsx
// import React from "react";
// import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
// import Footer from "./component.js/Fotter"; // ← make sure the filename is correct
// import Header from "./component.js/Header";
// import Home from "./pages/Home";
// import AuthPage from "./pages/Login";
// import { Provider } from "react-redux";
// import store from "./store/Store";
// import { onAuthStateChanged } from "firebase/auth";
// import { auth } from "./firebase";
// import { useDispatch } from "react-redux";
// import { setUser, clearUser} from "./store/userSlice";
// import { useEffect } from "react";

// // ✅ Layout component with Header, Footer and nested routes
// function AppLayout() {
//   return (
//     <Provider store={store}>
//       {/* // flex-col makes children stack vertically // min-h-screen ensures full
//       viewport height */}
//       <div className="flex flex-col min-h-screen bg-base-200">
//         <Header />

//         {/* flex-1 takes all remaining space so footer stays at bottom */}
//         <main className="flex-1">
//           <Outlet />
//         </main>

//         <Footer />
//       </div>
//     </Provider>
//   );
// }

// // ✅ Define your routes here
// const appRouter = createBrowserRouter([
//   {
//     path: "/",
//     element: <AppLayout />,
//     children: [
//       {
//         index:true , // default route for "/"
//         element: <Home/>,
//       },
//       {
//         path: "/login",
//         element: <AuthPage/>,
//       },
//       // add more child routes here…
//     ],
//   },
// ]);

// // ✅ Main App component uses RouterProvider
// function App() {

//   const dispatch = useDispatch();

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (user) => {
//       if (user) {
//         dispatch(
//           setUser({
//             uid: user.uid,
//             email: user.email,
//             displayName: user.displayName,
//             photoURL: user.photoURL,
//           })
//         );
//       } else {
//         dispatch(clearUser());
//       }
//     });

//     return () => unsubscribe();
//   }, [dispatch]);

//   return <RouterProvider router={appRouter} />;
// }

// export default App;


import React, { useEffect } from "react";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Footer from "./component.js/Fotter"; // check spelling of folder/file
import Header from "./component.js/Header";
import Home from "./pages/Home";
import AuthPage from "./pages/Login";
import { Provider, useDispatch, useSelector } from "react-redux";
import store from "./store/Store";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";
import { setUser, clearUser } from "./store/userSlice";
import Feed from "./component.js/Feed";
import Spinner from "./component.js/Spinner";

// Layout with Header/Footer and nested routes
function AppLayout() {

  const loading = useSelector((state) => {
    state.user.loading
  })

  if (loading) return <Spinner />
  
  
  return (
    <div className="flex flex-col min-h-screen bg-base-200">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

// Define routes
const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "/login", element: <AuthPage /> },
      { path: "/feed", element: <Feed/> },
    ],
  },
]);

// Main App component
function AppInner() {
  const dispatch = useDispatch();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        dispatch(
          setUser({
            uid: user.uid,
            email: user.email,
            displayName: user.displayName,
            photoURL: user.photoURL || " ",
          })
        );
      } else {
        dispatch(clearUser());
      }
    });
    return () => unsubscribe();
  }, [dispatch]);

  return <RouterProvider router={appRouter} />;
}

// ✅ Export App with Provider at the top
export default function App() {
  return (
    <Provider store={store}>
      <AppInner />
    </Provider>
  );
}

