import { Metadata } from 'next'
import styles from '@/assets/sass/About.module.scss'

export const metadata: Metadata = {
  title: "About",
  description: "About page",
  keywords: ["About", "About us", "1976"]
}

const About = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.hero__text}>
        <h1 className={styles.hero__title}>
          Designed for Living.<br />
          Built for Comfort.
        </h1>
        <p className={styles.hero__desc}>
          At our store, we believe your home should reflect both your style and your lifestyle. 
          Whether you're creating a cozy corner to unwind, furnishing a space for gathering and 
          connection, or elevating your interior with timeless pieces, we're here to help you 
          bring it all together. Discover furniture that blends comfort, function, and design – 
          so you can live beautifully every day.
        </p>
      </div>

      <div className={styles.hero__imageCol}>
        <img
          src="/about-1.jpeg"
          alt="Living room"
          className={styles.hero__image}
        />
      </div>
    </section>
  )
}

export default About