'use client'
import { productType } from '@/types/productType';
import axios from 'axios';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import styles from '@/assets/sass/ProductDetails.module.scss';


const ProductDetails = () => {
    const { id } = useParams<{ id: string }>();
    const [product, setProduct] = useState<productType | null>(null);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        axios
            .get(`https://fakestoreapi.com/products/${id}`)
            .then(res => setProduct(res.data))
            .catch(err => console.log(err));
    }, [id]);

    if (!product) return <div className={styles.loading}>Loading...</div>;

    return (
        <div className={styles.wrapper}>
            {/* Sol — şəkil */}
            <div className={styles.imageCol}>
                <img src={product.image} alt={product.title} className={styles.image} />
            </div>

            {/* Sağ — məlumatlar */}
            <div className={styles.infoCol}>

                {/* Breadcrumb */}
                <nav className={styles.breadcrumb}>
                    <span>» Shop now : </span>
                    <span>» {product.title}</span>
                </nav>

                <h1 className={styles.title}>{product.title}</h1>

                <p className={styles.price}>${product.price.toFixed(2)}</p>

                <p className={styles.description}>{product.description}</p>

                {/* Cart row */}
                <div className={styles.cartRow}>
                    <div className={styles.quantityBox}>
                        <button
                            className={styles.qtyBtn}
                            onClick={() => setQuantity(q => Math.max(1, q - 1))}
                        >−</button>
                        <span className={styles.qtyValue}>{quantity}</span>
                        <button
                            className={styles.qtyBtn}
                            onClick={() => setQuantity(q => q + 1)}
                        >+</button>
                    </div>

                    <button className={styles.addToCart}>
                        ADD TO CART
                    </button>
                </div>

                {/* Meta */}
                <div className={styles.meta}>
                    <p><strong>Category:</strong> {product.category}</p>
                </div>

            </div>
        </div>
    );
};

export default ProductDetails;