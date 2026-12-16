"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "../../types/products";
import ProductCard from "./ProductCard";
import styles from "./SimilarProducts.module.css";

export default function SimilarProducts({ products }: { products: Product[] }) {
  const listRef = useRef<HTMLUListElement>(null);

  const scroll = (direction: number) => {
    listRef.current?.scrollBy({
      left: direction * listRef.current.clientWidth,
      behavior: "smooth",
    });
  };

  if (products.length === 0) return null;

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>Similar artworks</h2>

        <div className={styles.navigation}>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => scroll(-1)}
            aria-label="Previous artworks"
          >
            <ChevronLeft size={24} strokeWidth={1.5} />
          </button>

          <button
            type="button"
            className={styles.arrow}
            onClick={() => scroll(1)}
            aria-label="Next artworks"
          >
            <ChevronRight size={24} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <ul ref={listRef} className={styles.list}>
        {products.map((product) => (
          <li key={product.id} className={styles.item}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
