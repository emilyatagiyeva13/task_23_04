import React from 'react'
import Link from './Link'
import { productType } from '@/types/productType'
import styles from '../assets/sass/Singleproduct.module.scss'

const SingleProduct = ({ id, title, price, image, category }: productType) => {
    return (
        <article className={styles.card}>

            {/* Image zone */}
            <div className={styles.card__visual}>
                <div className={styles.card__imgBg} />
                <img src={image} alt={title} className={styles.card__img} />

                {/* Hover overlay */}
                <div className={styles.card__overlay}>
                    <Link href={`/product/${id}`} className={styles.card__quickView}>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx="12" cy="12" r="3" />
                        </svg>
                        Quick View
                    </Link>
                </div>

                {/* Wishlist */}
                <button className={styles.card__wishlist} aria-label="Wishlist">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                </button>
            </div>

            {/* Info */}
            <div className={styles.card__body}>
                <div className={styles.card__meta}>
                    <span className={styles.card__category}>{category}</span>
                    <span className={styles.card__rating}>
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="#c9a96e" stroke="none">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                        4.8
                    </span>
                </div>

                <h3 className={styles.card__title}>
                    <Link href={`/product/${id}`} className={styles.card__titleLink}>
                        {title}
                    </Link>
                </h3>

                <div className={styles.card__footer}>
                    <span className={styles.card__price}>${price.toFixed(2)}</span>
                    <Link href={`/product/${id}`} className={styles.card__btn}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </Link>
                </div>
            </div>

        </article>
    )
}

export default SingleProduct