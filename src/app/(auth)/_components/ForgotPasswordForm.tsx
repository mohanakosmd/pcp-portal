"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Sms } from "iconsax-reactjs";

export function ForgotPasswordForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      let data: { error?: string } = {};
      try {
        data = (await response.json()) as { error?: string };
      } catch {
        // ignore
      }
      if (!response.ok) {
        setError(data.error || "Could not send the code. Please try again.");
        return;
      }
      router.push(`/forgot-password-otp?email=${encodeURIComponent(email)}`);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="form-stack" onSubmit={handleSubmit}>
      <div>
        <h2 className="section-title section-title--left">Reset your password</h2>
        <p className="section-hint section-hint--left">
          Forgot your password? Please enter your email and we&apos;ll send you a 6-digit code.
        </p>
        <label className="field-label" htmlFor="email">
          Email
        </label>
        <div className="input-modern">
          <span className="input-modern__icon" aria-hidden="true">
            <Sms size={18} color="currentColor" variant="Linear" />
          </span>
          <input
            id="email"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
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

      <button type="submit" className="action-btn" aria-label="Get OTP" disabled={submitting}>
        <span>{submitting ? "Sending…" : "Get OTP"}</span>
        <ArrowRight size={15} color="#ffffff" variant="Linear" />
      </button>
    </form>
  );
}
