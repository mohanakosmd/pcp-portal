import { HamburgerMenu } from "iconsax-reactjs";

import { DashSearch } from "./DashSearch";
import { NotificationBell } from "./NotificationBell";

function computeInitials(name: string, fallbackFromEmail: string): string {
  const cleaned = name.trim().replace(/\s+/g, " ");
  if (cleaned) {
    const parts = cleaned.split(" ");
    const first = parts[0]?.[0] ?? "";
    const last = parts.length > 1 ? parts[parts.length - 1][0] : parts[0]?.[1] ?? "";
    const initials = (first + last).toUpperCase();
    if (initials) return initials;
  }
  return (fallbackFromEmail.trim()[0] || "?").toUpperCase();
}

function computeDisplayName(name: string, fallbackFromEmail: string): string {
  const cleaned = name.trim();
  if (cleaned) return cleaned;
  const local = fallbackFromEmail.split("@")[0] ?? "";
  return local || "User";
}

export function DashTopbar({ name = "", email = "" }: { name?: string; email?: string }) {
  const displayName = computeDisplayName(name, email);
  const initials = computeInitials(name, email);
  return (
    <header className="dash-topbar">
      <button
        type="button"
        className="dash-menu-btn"
        id="dash-menu-btn"
        aria-label="Open menu"
        aria-expanded="false"
        aria-controls="dash-sidebar"
      >
        <HamburgerMenu size={22} color="currentColor" variant="Linear" />
      </button>

      <DashSearch />

      <div className="dash-topbar__tools">
        <NotificationBell />
        <span className="dash-topbar__divider" aria-hidden="true" />
        <div className="dash-user">
          <div className="dash-user__meta">
            <strong>{displayName}</strong>
            <span>PCP</span>
          </div>
          <div className="dash-user__avatar" aria-hidden="true">
            {initials}
          </div>
        </div>
      </div>
    </header>
  );
}
