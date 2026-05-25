import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import Input from "../../components/common/Input";
import Button from "../../components/common/Button";

import PasswordInput from "../../components/auth/PasswordInput";

import AuthLayout from "../../components/auth/AuthLayout";

import AuthCard from "../../components/auth/AuthCard";

const Signup = () => {
  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

  // Handle Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  // Validation
  const validateForm = () => {
    if (!formData.name) {
      return "Name is required";
    }

    if (!formData.email) {
      return "Email is required";
    }

    if (!formData.password) {
      return "Password is required";
    }

    if (
      formData.password.length < 6
    ) {
      return "Password must be at least 6 characters";
    }

    if (
      formData.password !==
      formData.confirmPassword
    ) {
      return "Passwords do not match";
    }

    return "";
  };

  // Submit
  const handleSubmit = async (
    e
  ) => {
    e.preventDefault();

    const validationError =
      validateForm();

    if (validationError) {
      setError(validationError);

      return;
    }

    try {
      setLoading(true);

      setError("");

      // Fake API delay
      await new Promise((resolve) =>
        setTimeout(resolve, 1500)
      );

      navigate("/login");
    } catch (err) {
      setError(
        "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Start organizing your productivity workflow."
    >
      <AuthCard>
        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          {/* Error */}
          {error && (
            <div
              className="
                p-4
                rounded-2xl
                bg-red-100
                text-red-600
                text-sm
              "
            >
              {error}
            </div>
          )}

          {/* Name */}
          <Input
            label="Full Name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
          />

          {/* Email */}
          <Input
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />

          {/* Password */}
          <PasswordInput
            label="Password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Create a password"
          />

          {/* Confirm Password */}
          <PasswordInput
            label="Confirm Password"
            name="confirmPassword"
            value={
              formData.confirmPassword
            }
            onChange={handleChange}
            placeholder="Confirm password"
          />

          {/* Submit */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full"
          >
            {loading
              ? "Creating account..."
              : "Create Account"}
          </Button>

          {/* Login */}
          <p
            className="
              text-center
              text-sm
              text-gray-500
              dark:text-gray-400
            "
          >
            Already have an account?{" "}

            <Link
              to="/login"
              className="
                text-blue-600
                font-medium
                hover:underline
              "
            >
              Login
            </Link>
          </p>
        </form>
      </AuthCard>
    </AuthLayout>
  );
};

export default Signup;