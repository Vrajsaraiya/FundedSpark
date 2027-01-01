import AuthLayout from "../components/layout/AuthLayout";
import { Link } from "react-router-dom";
import { useState } from "react";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import Alert from "../components/common/Alert";

function Register({ onRegisterSuccess }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (new TextEncoder().encode(formData.password).length > 72) {
      setError("Password must not exceed 72 bytes.");
      return;
    }

    setIsLoading(true);

    try {
      const apiUrl = import.meta.env.VITE_API_URL;

      if (!apiUrl) {
        throw new Error("API URL is not configured.");
      }

      const registrationData = {
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
      };
      const response = await fetch(`${apiUrl}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(registrationData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Registration failed. Please try again.",
        );
      }

      setSuccess("Your account has been created successfully.");
      setFormData({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      onRegisterSuccess?.(data);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthLayout>
      <div className="mb-7">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-brand">
          Account setup
        </p>
        <h1 className="text-3xl font-semibold tracking-[-0.04em] text-text-primary sm:text-4xl">
          Create your account
        </h1>
        <p className="mt-3 text-sm leading-6 text-text-muted">
          Enter your details to register with FundedSpark.
        </p>
      </div>

      <div className="rounded-card border border-border bg-surface p-5 sm:p-7">
        {error && (
          <div className="mb-5">
            <Alert variant="error">{error}</Alert>
          </div>
        )}

        {success && (
          <div className="mb-5">
            <Alert variant="success">{success}</Alert>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Full name"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            autoComplete="name"
            required
          />

          <Input
            label="Email address"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            autoComplete="email"
            required
          />

          <Input
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Create a password"
            autoComplete="new-password"
            required
          />

          <Input
            label="Confirm password"
            name="confirmPassword"
            type="password"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Enter your password again"
            autoComplete="new-password"
            required
          />

          <p className="-mt-2 text-xs leading-relaxed text-text-subtle">
            Use at least 8 characters for your password.
          </p>

          <Button
            type="submit"
            size="large"
            className="w-full"
            disabled={isLoading}
          >
            {isLoading ? "Creating account..." : "Create Account"}
          </Button>
        </form>

        <div className="mt-6 border-t border-border pt-6 text-center">
          <p className="text-sm text-text-muted">
            Already have an account? <Link className="rounded-sm font-medium text-brand hover:underline" to="/login">Sign in</Link>
          </p>
        </div>
      </div>

      <p className="mt-6 text-center text-xs leading-5 text-text-muted">
        By creating an account, you agree to our Terms of Service and Privacy
        Policy.
      </p>
    </AuthLayout>
  );
}

export default Register;
