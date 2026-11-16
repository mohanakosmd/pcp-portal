import { ShieldTick } from "iconsax-reactjs";

export function DashFooter() {
  return (
    <footer className="dash-page-footer" role="contentinfo">
      <div className="dash-page-footer__inner">
        <div className="dash-page-footer__row">
          <span className="dash-page-footer__label">Security standard</span>
          <span className="dash-page-footer__sep" aria-hidden="true" />
          <span
            className="dash-page-footer__hipaa"
            aria-label="HIPAA compliant and security"
          >
            <ShieldTick
              className="dash-page-footer__lock"
              size={15}
              color="currentColor"
              variant="Linear"
            />
            HIPAA Compliant &amp; Security
          </span>
          <span className="dash-page-footer__sep" aria-hidden="true" />
          <span className="dash-page-footer__note">
            PHI processed per applicable privacy &amp; security requirements.
          </span>
        </div>
      </div>
    </footer>
  );
}
