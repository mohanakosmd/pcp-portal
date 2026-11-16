"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  AddCircle,
  ArrowLeft2,
  DocumentText1,
  FolderOpen,
  Home2,
  LogoutCurve,
  ProfileCircle,
} from "iconsax-reactjs";

type NavItem = {
  href: string;
  label: string;
  icon: React.ReactNode;
};

const ICON_SIZE = 21;

const primaryNav: NavItem[] = [
  {
    href: "/dashboard",
    label: "Home",
    icon: <Home2 size={ICON_SIZE} color="currentColor" variant="Linear" />,
  },
  {
    href: "/create-case",
    label: "Create New Case",
    icon: <AddCircle size={ICON_SIZE} color="currentColor" variant="Linear" />,
  },
  {
    href: "/cases",
    label: "Cases",
    icon: <FolderOpen size={ICON_SIZE} color="currentColor" variant="Linear" />,
  },
  {
    href: "/reports",
    label: "Reports",
    icon: <DocumentText1 size={ICON_SIZE} color="currentColor" variant="Linear" />,
  },
  {
    href: "/profile",
    label: "My Profile",
    icon: <ProfileCircle size={ICON_SIZE} color="currentColor" variant="Linear" />,
  },
];

export function DashSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <aside className="dash-sidebar" id="dash-sidebar" aria-label="Main navigation">
      <div className="dash-sidebar__head">
        <div className="dash-sidebar__brand">
          <strong>PCP Portal</strong>
          <span>SPECIALIZATION</span>
        </div>
        <button
          type="button"
          className="dash-sidebar__toggle"
          id="dash-sidebar-toggle"
          aria-expanded="true"
          aria-label="Collapse side navigation"
        >
          <ArrowLeft2 size={17} color="currentColor" variant="Linear" />
        </button>
      </div>

      <nav className="dash-nav">
        {primaryNav.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={isActive ? "is-active" : undefined}
              aria-current={isActive ? "page" : undefined}
              data-nav-label={item.label}
            >
              {item.icon}
              <span className="dash-nav__text">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="dash-sidebar__foot">
        <a
          href="/login"
          data-nav-label="Logout"
          onClick={async (event) => {
            event.preventDefault();
            try {
              await fetch("/api/auth/logout", { method: "POST" });
            } catch {
              // proceed to login regardless — cookie may already be gone
            }
            router.replace("/login");
            router.refresh();
          }}
        >
          <LogoutCurve size={19} color="currentColor" variant="Linear" />
          <span className="dash-nav__text">Logout</span>
        </a>
      </div>
    </aside>
  );
}
