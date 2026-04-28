"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import SingleProduct from "@/components/SingleProduct";
import { productType } from "@/types/productType";
import styles from "../../../assets/sass/Shop.module.scss";


// 
const PER_PAGE = 16;

export default function Product() {
  const [products, setProducts] = useState<productType[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(1000);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    // IKI sorgunu eyni anda gondermek ucun Promise istifade ederik yeni her ikiside bitdikden sonra cavab verecek 
    Promise.all([
      axios.get("https://fakestoreapi.com/products"),
      axios.get("https://fakestoreapi.com/products/categories"),
    ]).then(([prodRes, catRes]) => {
      const prods: productType[] = prodRes.data;
      setProducts(prods);

      
      const max = Math.ceil(Math.max(...prods.map((p) => p.price)));
      const min = Math.floor(Math.min(...prods.map((p) => p.price)));
      setMaxPrice(max);
      setMinPrice(min);
      setPriceMin(min);
      setPriceMax(max);
      setCategories(catRes.data);
      setLoading(false);
    });
  }, []);

  const filtered = products.filter((p) => p.price >= priceMin && p.price <= priceMax);
  const paginated = filtered.slice(0, PER_PAGE);

  return (
    <div className={styles.shop}>

      <aside className={styles.sidebar}>

        <div className={styles.sidebar__section}>
          <div className={styles.sidebar__heading}>
            <span className={styles.sidebar__arrow}>▲</span>
            FILTER BY PRICE
          </div>

          <div className={styles.sidebar__dualRange}>
            <div className={styles.sidebar__rangeTrack}>
              <div
                className={styles.sidebar__rangeFill}
                style={{
                  left: `${((priceMin - minPrice) / (maxPrice - minPrice)) * 100}%`,
                  right: `${100 - ((priceMax - minPrice) / (maxPrice - minPrice)) * 100}%`,
                }}
              />
            </div>
            <input
              type="range"
              min={minPrice}
              max={maxPrice}
              value={priceMin}
              onChange={(e) => {
                const val = Number(e.target.value);
                if (val < priceMax) setPriceMin(val);
              }}
              className={`${styles.sidebar__rangeInput} ${styles.sidebar__rangeInput__min}`}
            />
            <input
              type="range"
              min={minPrice}
              max={maxPrice}
              value={priceMax}
              onChange={(e) => {
                const val = Number(e.target.value);
                if (val > priceMin) setPriceMax(val);
              }}
              className={`${styles.sidebar__rangeInput} ${styles.sidebar__rangeInput__max}`}
            />
          </div>

          <div className={styles.sidebar__priceValues}>
            <span className={styles.sidebar__priceBox}>${priceMin}</span>
            <span className={styles.sidebar__priceSep}>—</span>
            <span className={styles.sidebar__priceBox}>${priceMax}</span>
          </div>
        </div>

        <div className={styles.sidebar__section}>
          <div className={styles.sidebar__heading}>
            <span className={styles.sidebar__arrow}>▲</span>
            CATEGORIES
          </div>
          <ul className={styles.sidebar__catList}>
            {categories.map((cat) => (
              <li key={cat} className={styles.sidebar__catItem}>
                <span className={styles.sidebar__catName}>
                  {cat.toUpperCase()}
                </span>
              </li>
            ))}
          </ul>
        </div>

      </aside>

      <main className={styles.main}>

        <div className={styles.toolbar}>
          <p className={styles.toolbar__count}>{filtered.length} results found</p>
        </div>

        {loading ? (
          <div className={styles.loading}>
            <div className={styles.loading__spinner} />
          </div>
        ) : filtered.length === 0 ? (
          <div className={styles.empty}>
            <p>No products found for selected filters.</p>
          </div>
        ) : (
          <div className={styles.grid}>
            {paginated.map((item) => (
              <div key={item.id} className={styles.grid__item}>
                <SingleProduct
                  id={item.id}
                  title={item.title}
                  price={item.price}
                  image={item.image}
                  category={item.category}
                  rating={item.rating}
                  description={item.description}
                  rate={item.rate}
                  count={item.count}
                />
              </div>
            ))}
          </div>
        )}

      </main>
    </div>
  );
}