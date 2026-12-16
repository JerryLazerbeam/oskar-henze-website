import { getAllPublishedProducts } from "../../services/product.service";
import FavoritesList from "../../components/products/FavoritesList";
import styles from "./FavoritesPage.module.css";

export default async function FavoritesPage() {
  const products = await getAllPublishedProducts();
  return (
    <section className={styles.FavoritesPage}>
      <div className={styles.favoritesHeader}>
        <h1>Favorites</h1>
        <p>A personal collection of your favorite artworks.</p>
      </div>
      <FavoritesList products={products} />
    </section>
  );
}
