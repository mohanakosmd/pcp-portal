"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, EyeSlash, Lock, Sms } from "iconsax-reactjs";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      let data: { error?: string } = {};
      try {
        data = (await response.json()) as { error?: string };
      } catch {
        // ignore
      }
      if (!response.ok) {
        setError(data.error || "Login failed.");
        return;
      }
      router.push(`/otp?email=${encodeURIComponent(email)}`);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="form-stack" onSubmit={handleSubmit}>
      <div>
        <label className="field-label" htmlFor="email">
          EMAIL ADDRESS
        </label>
        <div className="input-modern">
          <span className="input-modern__icon" aria-hidden="true">
            <Sms size={18} color="currentColor" variant="Linear" />
          </span>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="jhon_travis@outlook.com"
            autoComplete="email"
          />
        </div>
      </div>

      <div>
        <label className="field-label" htmlFor="password">
          PASSWORD
        </label>
        <div className="input-modern input-modern--with-toggle">
          <span className="input-modern__icon" aria-hidden="true">
            <Lock size={18} color="currentColor" variant="Linear" />
          </span>
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            autoComplete="current-password"
          />
          <button
            type="button"
            className="password-toggle"
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            onClick={() => setShowPassword((v) => !v)}
          >
            {showPassword ? (
              <EyeSlash size={18} color="currentColor" variant="Linear" />
            ) : (
              <Eye size={18} color="currentColor" variant="Linear" />
            )}
          </button>
        </div>
      </div>

      {error ? (
        <p
          className="section-hint section-hint--left"
          role="alert"
          style={{ color: "#b91c1c", margin: 0 }}
        >
          {error}
        </p>
      ) : null}

      <button className="btn-primary" type="submit" disabled={submitting}>
        {submitting ? "Sending code…" : "Login"}
      </button>
      <p className="forgot-wrap">
        <a href="/forgot-password" className="link-forgot">
          Forgot Password?
        </a>
      </p>
    </form>
  );
}
