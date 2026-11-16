import Link from "next/link";
import { ArrowRight, TickCircle } from "iconsax-reactjs";

export default function SuccessPage() {
  return (
    <div className="success-card" role="status" aria-live="polite">
      <div className="success-card__accent" aria-hidden="true" />

      <div className="success-badge" aria-hidden="true">
        <span className="success-badge__pulse" />
        <span className="success-badge__pulse success-badge__pulse--delayed" />
        <span className="success-badge__core">
          <TickCircle size={34} color="#ffffff" variant="Bold" />
        </span>
      </div>

      <p className="success-card__eyebrow">Password updated</p>
      <h2 className="success-card__title">You&apos;re ready to sign in again</h2>
      <p className="success-card__lead">
        Your password was changed successfully. Use your new credentials the next time you open
        PCP Portal.
      </p>

      <ul className="success-card__list">
        <li>
          <span className="success-card__list-icon" aria-hidden="true">
            <TickCircle size={16} color="currentColor" variant="Linear" />
          </span>
          <span>Your session stays protected with the same HIPAA-grade security.</span>
        </li>
        <li>
          <span className="success-card__list-icon" aria-hidden="true">
            <TickCircle size={16} color="currentColor" variant="Linear" />
          </span>
          <span>Return to login to open your home page.</span>
        </li>
      </ul>

      <Link
        href="/login"
        className="action-btn success-card__cta"
        aria-label="Continue to login"
      >
        <span>Continue to login</span>
        <ArrowRight size={15} color="#ffffff" variant="Linear" />
      </Link>
    </div>
  );
}
