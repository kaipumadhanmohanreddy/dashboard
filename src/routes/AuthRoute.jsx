import { Navigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

const AuthRoute = ({
  children,
}) => {
  const { isAuthenticated } =
    useAuth();

  if (isAuthenticated) {
    return (
      <Navigate to="/dashboard" />
    );
  }

  return children;
};

export default AuthRoute;