import styles from "../assets/sass/Navbar.module.scss";
import Link from "@/components/Link";

const navItems = [
  { label: "HOME", href: "/" },
  { label: "ABOUT", href: "/about" },
  { label: "PRODUCTS", href: "/product" },
  { label: "CONTACT", href: "/contact" },
];

export default function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className={styles.navbar__inner}>

        <div className={styles.navbar__left}>
          <Link href="/" className={styles.navbar__logo}>
            <SynoryIcon />
            <span>SYNORY</span>
          </Link>
        </div>

        <div className={styles.navbar__centerLeft}>
          <Link href="/account" className={styles.navbar__account}>
            MY ACCOUNT
          </Link>
          <div className={styles.navbar__actions}>
            <button className={styles.navbar__iconBtn} aria-label="Search">
              <SearchIcon />
            </button>
            <button className={`${styles.navbar__iconBtn} ${styles.navbar__iconBtn__cart}`} aria-label="Cart">
              <CartIcon />
            </button>
          </div>
        </div>

        <nav className={styles.navbar__nav}>
          {navItems.map((item) => (
            <div key={item.label} className={styles.navbar__navItem}>
              <Link href={item.href} className={styles.navbar__navLink}>
                {item.label}
              </Link>
            </div>
          ))}
        </nav>

        <div className={styles.navbar__right}>
          <Link href="/product" className={styles.navbar__purchaseBtn}>
            SHOP NOW
          </Link>
        </div>

      </div>
    </header>
  );
}

function SynoryIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 2L4 8v12l10 6 10-6V8L14 2z" stroke="#c9a96e" strokeWidth="1.8" fill="none" />
      <path d="M14 6l-6 3.5v7L14 20l6-3.5v-7L14 6z" stroke="#c9a96e" strokeWidth="1.2" fill="none" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  );
}