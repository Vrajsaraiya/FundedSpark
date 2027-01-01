import AuthLayout from "../components/layout/AuthLayout";
import { Link } from "react-router-dom";
import { useState } from "react";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import Alert from "../components/common/Alert";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setError("Password reset is not available yet.");
  }

  return (
    <AuthLayout>
      <div className="mb-7">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-brand">
          Account recovery
        </p>
        <h1 className="text-3xl font-semibold tracking-[-0.04em] text-text-primary sm:text-4xl">
          Forgot your password?
        </h1>
        <p className="mt-3 text-sm leading-6 text-text-muted">
          Enter the email address associated with your account.
        </p>
      </div>

      <div className="rounded-card border border-border bg-surface p-5 sm:p-7">
        {error && (
          <div className="mb-5">
            <Alert variant="info">{error}</Alert>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Email address"
            name="email"
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setError("");
            }}
            placeholder="you@example.com"
            autoComplete="email"
            required
          />

          <Button type="submit" size="large" className="w-full">
            Continue
          </Button>
        </form>

        <div className="mt-6 border-t border-border pt-6 text-center">
          <Link
            className="rounded-sm font-medium text-brand hover:underline"
            to="/login"
          >
            Back to Sign In
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}

export default ForgotPassword;
