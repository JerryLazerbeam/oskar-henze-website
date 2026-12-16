import { searchProducts } from "../../services/product.service";
import ProductGrid from "../../components/products/ProductGrid";
import styles from "./SearchPage.module.css";

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";
  const products = await searchProducts(query);
  return (
    <section className={styles.searchPage}>
      <div className={styles.searchHeader}>
        <h1>Searchresult: {query}</h1>
        <p>{products.length} artworks found</p>
      </div>

      {products.length > 0 ? (
        <ProductGrid products={products} />
      ) : (
        <p className={styles.emptyState}>
          No artworks found matching your search {query}
        </p>
      )}
    </section>
  );
}
