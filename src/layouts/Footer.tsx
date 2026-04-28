import Link from '@/components/Link'
import React from 'react'
import styles from "../assets/sass/Footer.module.scss"

const brandLogos = [
  { id: 1, alt: "Asko Furniture Ltd. Finland", href: "#", src: "/images/footer_top_icons/alberts-brand.svg" },
  { id: 2, alt: "YF Furniture", href: "#", src: "/images/footer_top_icons/asko-furniture-brand.svg" },
  { id: 3, alt: "Globe Furniture Rentals", href: "#", src: "/images/footer_top_icons/globe-brand.svg" },
  { id: 4, alt: "Kronheims", href: "#", src: "/images/footer_top_icons/kronheims-brand.svg" },
  { id: 5, alt: "Logitech", href: "#", src: "/images/footer_top_icons/tyler-stone-brand.svg" },
  { id: 6, alt: "Diamond Logo", href: "#", src: "/images/footer_top_icons/yf-furniture-brand.svg" },
];
const footerLinks = [
  {
    col: [
      { label: "CUSTOMER SERVICE", href: "/customer-service" },
      { label: "FIND STORE", href: "/find-store" },
      { label: "ABOUT SYNORY", href: "/about" },
      { label: "PRESS LOUNGE", href: "/press" },
    ],
  },
  {
    col: [
      { label: "FEATURES", href: "/features" },
      { label: "SERVICES WE PROVIDE", href: "/services" },
      { label: "ON SALES", href: "/sales" },
      { label: "NEW COLLECTIONS", href: "/new-collections" },
    ],
  },
];

const socialLinks = [
  { id: "facebook", href: "#", label: "Facebook" },
  { id: "x", href: "#", label: "X (Twitter)" },
  { id: "instagram", href: "#", label: "Instagram" },
  { id: "youtube", href: "#", label: "YouTube" },
];

const legalLinks = [
  { label: "Cookies", href: "/cookies" },
  { label: "Terms & conditions", href: "/terms" },
  { label: "Privacy policy", href: "/privacy" },
];

const Footer = () => {
  return (
    <footer className={styles.footer}>

      {/* Brands */}
      <div className={styles.footer__brands}>
        {brandLogos.map((brand) => (
          <a key={brand.id} href={brand.href} className={styles.footer__brandItem}>
            <img
              src={brand.src}
              alt={brand.alt}
              className={styles.footer__brandImg}
            />
          </a>
        ))}
      </div>

      {/* Main */}
      <div className={styles.footer__main}>

        {/* Link sütunları */}
        <div className={styles.footer__links}>
          {footerLinks.map((group, i) => (
            <ul key={i} className={styles.footer__linkCol}>
              {group.col.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className={styles.footer__link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>

        {/* Newsletter */}
        <div className={styles.footer__newsletter}>
          <h3 className={styles.footer__newsletterTitle}>Subscribe to Our Newsletter</h3>
          <p className={styles.footer__newsletterDesc}>
            Subscribe to our newsletter for new products, trends and offers.
          </p>
          <div className={styles.footer__newsletterForm}>
            <input
              type="email"
              placeholder="Enter email address.."
              className={styles.footer__newsletterInput}
            />
            <button className={styles.footer__newsletterBtn}>SUBSCRIBE</button>
          </div>
        </div>

        {/* Social */}
        <div className={styles.footer__social}>
          <h3 className={styles.footer__socialTitle}>Join our Community</h3>
          <div className={styles.footer__socialLinks}>
            {socialLinks.map((s) => (
              <a key={s.id} href={s.href} aria-label={s.label} className={styles.footer__socialBtn}>
                <img
                  src={`/images/social/${s.id}.svg`}
                  alt={s.label}
                  className={styles.footer__socialIcon}
                />
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className={styles.footer__bottom}>
        <p className={styles.footer__copyright}>
          2026 © Synory Theme. All Rights Reserved.
        </p>
        <ul className={styles.footer__legal}>
          {legalLinks.map((item, i) => (
            <li key={item.label}>
              <Link href={item.href} className={styles.footer__legalLink}>
                {item.label}
              </Link>
              {i < legalLinks.length - 1 && (
                <span className={styles.footer__legalDot}>•</span>
              )}
            </li>
          ))}
        </ul>
      </div>

    </footer>)
}

export default Footer