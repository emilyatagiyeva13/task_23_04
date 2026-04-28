import Link from '@/components/Link'
import styles from "../../../assets/sass/Hero.module.scss"

import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Home',
  description: 'Shop page',
  keywords: ['Shop', 'Shopping'],

}

const Home = () => {
  return (
    <div>
      <section className={styles.hero}>
        <img src="/images/home-1-banner-1.webp" alt="Hero background" className={styles.hero__image} />
        <div className={styles.hero__content}>
          <p className={styles.hero__subtitle}>Crafting Comfort, Shaping Style</p>
          <h1 className={styles.hero__title}>
            Your Home, Our<br />Passion
          </h1>
          <p className={styles.hero__desc}>
            From modern minimalist to timeless classics, our collection offers something for
            every taste, transforming any space into a place you'll love.
          </p>
          <Link href="/product" className={styles.hero__btn}>
            <span>Discover Now</span>
            <div className={styles.hero__btnIcon}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </div>
          </Link>
        </div>
      </section>




    </div>
  )
}

export default Home