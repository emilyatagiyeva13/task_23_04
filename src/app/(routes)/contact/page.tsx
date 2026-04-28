'use client'
import styles from '@/assets/sass/Contact.module.scss'



const Contact = () => {
  return (
    <section className={styles.contact}>

      <div className={styles.info}>
        <h2 className={styles.info__title}>Contact Info</h2>

        <div className={styles.info__item}>
          <span className={styles.info__icon}>📍</span>
          <div>
            <p className={styles.info__label}>Head Office</p>
            <p className={styles.info__text}>187 Rogers dr</p>
            <p className={styles.info__text}>STOUGHTON, MA 02072</p>
            <p className={styles.info__text}>United States</p>
            <a href="#" className={styles.info__link}>Get Direction </a>
          </div>
        </div>

        <div className={styles.info__item}>
          <span className={styles.info__icon}>💬</span>
          <div>
            <p className={styles.info__label}>Chat with us</p>
            <p className={styles.info__text}>We are here 24/7 to help</p>
            <a href="mailto:sik6mart@gmail.com" className={styles.info__link}>sik6mart@gmail.com</a>
          </div>
        </div>

        <div className={styles.info__item}>
          <span className={styles.info__icon}>📞</span>
          <div>
            <p className={styles.info__label}>Hotline</p>
            <p className={styles.info__text}>Mon - Fri: 8am - 4pm</p>
            <a href="tel:+1234567890" className={styles.info__link}>+123 456 7890</a>
          </div>
        </div>
      </div>

      {/* Sağ — Form */}
      <div className={styles.form}>
        <h2 className={styles.form__title}>Leave a Message</h2>
        <p className={styles.form__subtitle}>
          We'd love to hear from you. Our friendly team is always here to help you.
        </p>

        <div className={styles.form__group}>
          <label className={styles.form__label}>Your name</label>
          <input type="text" className={styles.form__input} />
        </div>

        <div className={styles.form__group}>
          <label className={styles.form__label}>Your email</label>
          <input type="email" className={styles.form__input} />
        </div>

        <div className={styles.form__group}>
          <label className={styles.form__label}>Subject</label>
          <input type="text" className={styles.form__input} />
        </div>

        <div className={styles.form__group}>
          <label className={styles.form__label}>Your message (optional)</label>
          <textarea className={styles.form__textarea} rows={6} />
        </div>

        <button className={styles.form__btn}>Send Message</button>
      </div>

    </section>
  )
}

export default Contact
