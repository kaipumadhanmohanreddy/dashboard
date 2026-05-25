import { useState } from "react";

import {
  Link,
} from "react-router-dom";

import Input from "../../components/common/Input";

import Button from "../../components/common/Button";

import AuthLayout from "../../components/auth/AuthLayout";

import AuthCard from "../../components/auth/AuthCard";

const ForgotPassword = () => {
  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  const [email, setEmail] =
    useState("");

  // Validation
  const validateForm = () => {
    if (!email) {
      return "Email is required";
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

      setSuccess("");

      // Fake API delay
      await new Promise((resolve) =>
        setTimeout(resolve, 1500)
      );

      setSuccess(
        "Password reset link sent successfully."
      );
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
      title="Forgot Password"
      subtitle="We’ll send you a password reset link."
    >
      <AuthCard>
        <form
          onSubmit={handleSubmit}
          className="space-y-6"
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

          {/* Success */}
          {success && (
            <div
              className="
                p-4
                rounded-2xl
                bg-green-100
                text-green-700
                text-sm
              "
            >
              {success}
            </div>
          )}

          {/* Email */}
          <Input
            label="Email"
            type="email"
            name="email"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
            placeholder="Enter your email"
          />

          {/* Submit */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full"
          >
            {loading
              ? "Sending..."
              : "Send Reset Link"}
          </Button>

          {/* Back */}
          <div className="text-center">
            <Link
              to="/login"
              className="
                text-sm
                text-blue-600
                hover:underline
              "
            >
              Back to Login
            </Link>
          </div>
        </form>
      </AuthCard>
    </AuthLayout>
  );
};

export default ForgotPassword;