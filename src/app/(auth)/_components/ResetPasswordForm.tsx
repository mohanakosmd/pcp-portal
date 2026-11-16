"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Eye, EyeSlash } from "iconsax-reactjs";

const STRONG_PASSWORD =
  "Password must be at least 8 characters and include uppercase, lowercase, number, and special character.";

function isStrongPassword(password: string): boolean {
  return (
    password.length >= 8 &&
    /[a-z]/.test(password) &&
    /[A-Z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[^A-Za-z0-9]/.test(password)
  );
}

export function ResetPasswordForm() {
  const router = useRouter();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    if (!newPassword) {
      setError("Please enter a new password.");
      return;
    }
    if (!isStrongPassword(newPassword)) {
      setError(STRONG_PASSWORD);
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: newPassword }),
      });
      let data: { error?: string } = {};
      try {
        data = (await response.json()) as { error?: string };
      } catch {
        // ignore
      }
      if (!response.ok) {
        setError(data.error || "Could not reset the password.");
        return;
      }
      router.push("/success");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="form-stack" onSubmit={handleSubmit}>
      <h2 className="section-title section-title--left">Reset Your Password</h2>

      <div>
        <label className="field-label" htmlFor="new-password">
          New password
        </label>
        <div className="input-modern input-modern--no-icon input-modern--with-toggle">
          <input
            id="new-password"
            type={showNew ? "text" : "password"}
            placeholder="Type New Password"
            autoComplete="new-password"
            value={newPassword}
            onChange={(e) => {
              setNewPassword(e.target.value);
              setError("");
            }}
            required
          />
          <PasswordToggle visible={showNew} onToggle={() => setShowNew((v) => !v)} />
        </div>
      </div>

      <div>
        <label className="field-label" htmlFor="confirm-password">
          Confirm password
        </label>
        <div className="input-modern input-modern--no-icon input-modern--with-toggle">
          <input
            id="confirm-password"
            type={showConfirm ? "text" : "password"}
            placeholder="Re-type Password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              setError("");
            }}
            required
          />
          <PasswordToggle visible={showConfirm} onToggle={() => setShowConfirm((v) => !v)} />
        </div>
      </div>

      {error ? (
        <p
          className="section-hint section-hint--left"
          style={{ color: "#b91c1c", margin: 0 }}
        >
          {error}
        </p>
      ) : null}

      <button type="submit" className="action-btn" aria-label="Submit new password" disabled={submitting}>
        <span>{submitting ? "Submitting…" : "Submit"}</span>
        <ArrowRight size={15} color="#ffffff" variant="Linear" />
      </button>

      <p className="password-instruction">
        Password must be at least 8 characters and include uppercase, lowercase, number, and
        special character.
      </p>
    </form>
  );
}

function PasswordToggle({
  visible,
  onToggle,
}: {
  visible: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      className="password-toggle"
      aria-label={visible ? "Hide password" : "Show password"}
      aria-pressed={visible}
      onClick={onToggle}
    >
      {visible ? (
        <EyeSlash size={18} color="currentColor" variant="Linear" />
      ) : (
        <Eye size={18} color="currentColor" variant="Linear" />
      )}
    </button>
  );
}
