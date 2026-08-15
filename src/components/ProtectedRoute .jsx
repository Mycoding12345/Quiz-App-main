
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
    const currentUser = JSON.parse(localStorage.getItem("signupData"));

    return currentUser ? children : <Navigate to="/Signup" />;
};

export default ProtectedRoute;


