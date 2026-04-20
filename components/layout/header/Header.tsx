"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import css from "./Header.module.css";

const links = [
  { href: "/", label: "Home" },
  { href: "/catalog", label: "Catalog" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className={css.header}>
      <div className={css.inner}>
        <Link className={css.logo} href="/" aria-label="TravelTrucks home">
          <Image
            alt="TravelTrucks"
            height={15}
            priority
            src="/logo.svg"
            width={136}
          />
        </Link>
        <nav className={css.nav} aria-label="Primary navigation">
          {links.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === link.href
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                className={isActive ? css.activeLink : css.link}
                href={link.href}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
