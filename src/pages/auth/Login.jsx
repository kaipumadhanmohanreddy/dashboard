import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import AuthLayout from "../../components/auth/AuthLayout";
import AuthCard from "../../components/auth/AuthCard";

import Input from "../../components/common/Input";
import Button from "../../components/common/Button";

import PasswordInput from "../../components/auth/PasswordInput";

const Login = () => {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [loading, setLoading] =
    useState(false);

  const [formData, setFormData] =
    useState({
      email: "",
      password: "",
    });

  const [errors, setErrors] =
    useState({});

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  // Validate Form
  const validateForm = () => {
    let newErrors = {};

    // Email Validation
    if (!formData.email) {
      newErrors.email =
        "Email is required";
    }

    // Password Validation
    if (!formData.password) {
      newErrors.password =
        "Password is required";
    }

    setErrors(newErrors);

    return (
      Object.keys(newErrors).length ===
      0
    );
  };

  // Submit Form
  const handleSubmit = (e) => {
    e.preventDefault();

    // Stop if invalid
    if (!validateForm()) return;

    // Start Loading
    setLoading(true);

    // Fake API Request
    setTimeout(() => {
      // Login User
      login();

      // Stop Loading
      setLoading(false);

      // Navigate Dashboard
      navigate("/dashboard");
    }, 1500);
  };

  return (
    <AuthLayout>
      <AuthCard
        title="Welcome Back"
        subtitle="Login to continue"
      >
        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          {/* Email */}
          <Input
            label="Email"
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
          />

          {/* Password */}
          <PasswordInput
            label="Password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
          />

          {/* Forgot Password */}
          <div className="flex justify-end">
            <Link
              to="/forgot-password"
              className="
                text-sm
                text-blue-600
                hover:underline
              "
            >
              Forgot Password?
            </Link>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            loading={loading}
          >
            Login
          </Button>

          {/* Signup Link */}
          <p
            className="
              text-center
              text-sm
              text-gray-600
            "
          >
            Don’t have an account?{" "}
            <Link
              to="/signup"
              className="
                text-blue-600
                font-medium
                hover:underline
              "
            >
              Signup
            </Link>
          </p>
        </form>
      </AuthCard>
    </AuthLayout>
  );
};

export default Login;