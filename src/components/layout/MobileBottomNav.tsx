"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import styles from "./MobileBottomNav.module.css"

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: "🏠" },
  { href: "/library", label: "Library", icon: "📚" },
  { href: "/study-rooms", label: "Rooms", icon: "🏛️" },
  { href: "/chat", label: "Chat", icon: "💬" },
  { href: "/profile", label: "Profile", icon: "👤" },
]

export default function MobileBottomNav() {
  const pathname = usePathname()

  return (
    <nav className={styles.bottomNav} aria-label="Mobile navigation">
      {NAV_ITEMS.map((item) => {
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname === item.href || pathname.startsWith(`${item.href}/`)

        return (
          <Link
            key={item.href}
            href={item.href}
            prefetch={true}
            className={`${styles.navItem} ${isActive ? styles.active : ""}`}
          >
            <span className={styles.icon} aria-hidden="true">
              {item.icon}
            </span>
            <span className={styles.label}>{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
