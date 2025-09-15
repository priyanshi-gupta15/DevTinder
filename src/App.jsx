// src/App.jsx
import React from "react";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Footer from "./component.js/Fotter"; // ← make sure the filename is correct
import Header from "./component.js/Header";
import Home from "./pages/Home";
import AuthPage from "./pages/Login";
import { Provider } from "react-redux";
import store from "./store/Store";

// ✅ Layout component with Header, Footer and nested routes
function AppLayout() {
  return (
    <Provider store={store}>
      {/* // flex-col makes children stack vertically // min-h-screen ensures full
      viewport height */}
      <div className="flex flex-col min-h-screen bg-base-200">
        <Header />

        {/* flex-1 takes all remaining space so footer stays at bottom */}
        <main className="flex-1">
          <Outlet />
        </main>

        <Footer />
      </div>
    </Provider>
  );
}

// ✅ Define your routes here
const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index:true , // default route for "/"
        element: <Home/>,
      },
      {
        path: "/login",
        element: <AuthPage/>,
      },
      // add more child routes here…
    ],
  },
]);

// ✅ Main App component uses RouterProvider
function App() {
  return <RouterProvider router={appRouter} />;
}

export default App;
