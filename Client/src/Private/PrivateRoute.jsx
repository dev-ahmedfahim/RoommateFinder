// File: src/Components/PrivateRoute.jsx (or your preferred location)

import React, { useContext } from "react";
import { Navigate, useLocation } from "react-router";
import { AuthContext } from "../Context/AuthContext"; // Adjust path to your AuthContext

const PrivateRoute = ({ children }) => {
  const { currentUser, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) {
    // You can return a loading spinner or a simple message here
    // This is important to prevent a flicker or premature redirect
    // while Firebase is checking the initial auth state.
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>{" "}
        {/* Example DaisyUI spinner */}
      </div>
    );
  }

  if (currentUser) {
    return children; // User is logged in, render the component they were trying to access
  }

  // User is not logged in, redirect them to the login page
  // Pass the current location in 'state.from' so you can redirect them back
  // to this page after they log in.
  return <Navigate to="/login" state={{ from: location }} replace />;
};

export default PrivateRoute;
