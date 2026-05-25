import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import DashboardLayout from "../components/layout/DashboardLayout";

import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";
import ForgotPassword from "../pages/auth/ForgotPassword";

import Dashboard from "../pages/Dashboard";
import Tasks from "../pages/Tasks";
import Notes from "../pages/Notes";
import Analytics from "../pages/Analytics";
import Calendar from "../pages/Calendar";
import Settings from "../pages/Settings";
import AIHelper from "../pages/AIHelper";

const AppRoutes = () => {
  return (
      <Routes>
        {/* Auth Routes */}
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

        <Route
          path="/forgot-password"
          element={
            <ForgotPassword />
          }
        />

        {/* Dashboard Routes */}
        <Route
          element={<DashboardLayout />}
        >
          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/tasks"
            element={<Tasks />}
          />

          <Route
            path="/notes"
            element={<Notes />}
          />

          <Route
            path="/analytics"
            element={<Analytics />}
          />

          <Route
            path="/calendar"
            element={<Calendar />}
          />

          <Route
            path="/settings"
            element={<Settings />}
          />

          <Route
            path="/ai-helper"
            element={<AIHelper />}
          />
        </Route>

        {/* Default Route */}
        <Route
          path="*"
          element={
            <Navigate
              to="/dashboard"
            />
          }
        />
      </Routes>
    
  );
};

export default AppRoutes;