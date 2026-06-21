import Link from "next/link";

const links = [
  { href: "/onboarding", label: "Onboarding" },
  { href: "/feed", label: "Feed" },
  { href: "/events", label: "Events" },
  { href: "/profile", label: "Profile" },
  { href: "/safety", label: "Safety" },
];

export function SiteNav() {
  return (
    <header className="site-nav-wrap">
      <div className="site-nav">
        <Link className="site-brand" href="/">
          <span className="brand-mark">C</span>
          <span>
            <strong>ConnectApp</strong>
            <small>Local belonging for immigrant adults</small>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {links.map((link) => (
            <Link className="nav-link" href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <Link className="nav-cta" href="/onboarding">
          Join the community
        </Link>
      </div>
    </header>
  );
}