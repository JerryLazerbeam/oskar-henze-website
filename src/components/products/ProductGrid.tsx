import ProductCard from "./ProductCard";
import type { Product } from "../../types/products";
import styles from "./ProductGrid.module.css";

interface ProductGridProps {
  products: Product[];
  title?: string;
}

export default function ProductGrid({
  products,
  title = "",
}: ProductGridProps) {
  return (
    <section className={styles.productsSection}>
      <h2>{title}</h2>

      <div className={styles.productsGrid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
