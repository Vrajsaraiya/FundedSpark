import AuthLayout from "../components/layout/AuthLayout";
import { Link } from "react-router-dom";
import { useState } from "react";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import Alert from "../components/common/Alert";

function Login({ onLoginSuccess }) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (error) setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const apiUrl = import.meta.env.VITE_API_URL;

      if (!apiUrl) {
        throw new Error("API URL is not configured.");
      }

      const response = await fetch(`${apiUrl}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to sign in. Please try again.");
      }

      onLoginSuccess?.(data);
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
          Account access
        </p>
        <h1 className="text-3xl font-semibold tracking-[-0.04em] text-text-primary sm:text-4xl">
          Sign in
        </h1>
        <p className="mt-3 text-sm leading-6 text-text-muted">
          Enter your credentials to access your FundedSpark account.
        </p>
      </div>

      <div className="rounded-card border border-border bg-surface p-5 sm:p-7">
        {error && (
          <div className="mb-5">
            <Alert variant="error">{error}</Alert>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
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

          <div>
            <div className="mb-2 flex items-center justify-between gap-3">
              <label
                htmlFor="login-password"
                className="text-sm font-medium text-text-primary"
              >
                Password
              </label>

              <Link
                className="rounded-sm text-xs font-medium text-brand hover:underline"
                to="/forgot-password"
              >
                Forgot password?
              </Link>
            </div>

            <Input
              id="login-password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
            />
          </div>

          <Button
            type="submit"
            size="large"
            className="w-full"
            disabled={isLoading}
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <div className="mt-6 border-t border-border pt-6 text-center">
          <p className="text-sm text-text-muted">
            Don't have an account?{" "}
            <Link
              className="rounded-sm font-medium text-brand hover:underline"
              to="/register"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>

      <p className="mt-6 text-center text-xs leading-5 text-text-muted">
        By signing in, you agree to our Terms of Service and Privacy Policy.
      </p>
    </AuthLayout>
  );
}

export default Login;
