"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeSwitcher from "@/components/ThemeSwitcher";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/projects/", label: "Projects" },
  { href: "/blog/", label: "Blog", external: true }, // a separate site
];

function isCurrent(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href.replace(/\/$/, ""));
}

/** The header bar: the links at the left, the theme button at the right. */
export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="top-bar">
      <nav className="top-links" aria-label="Primary">
        {LINKS.map(({ href, label, external }) => {
          const Anchor = external ? "a" : Link;
          return (
            <Anchor
              key={href}
              href={href}
              aria-current={isCurrent(pathname, href) ? "page" : undefined}
            >
              {label}
            </Anchor>
          );
        })}
      </nav>
      <ThemeSwitcher />
    </header>
  );
}
