"use client";

import { useFavorites } from "../../context/FavoritesContext";
import type { Product } from "../../types/products";
import ProductGrid from "./ProductGrid";
import styles from "../../app/favorites/FavoritesPage.module.css";

interface FavoritesListProps {
  products: Product[];
}

export default function FavoritesList({ products }: FavoritesListProps) {
  const { favorites, isLoaded } = useFavorites();

  const favoriteProducts = products.filter((product) => {
    return favorites.includes(product.id);
  });

  if (!isLoaded) {
    return <div className={styles.loadingState} />;
  }

  if (!favoriteProducts.length) {
    return (
      <div className={styles.emptyState}>
        <h2>No favorites yet</h2>
        <p>Save your favorite artworks by clicking the heart icon.</p>
      </div>
    );
  }

  return <ProductGrid products={favoriteProducts} />;
}
