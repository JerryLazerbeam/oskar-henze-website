import { getPublishedProducts } from "../../services/product.service";
import { getArtworkCategories } from "../../services/strapi.service";
import ArtworkFilters from "../../components/products/ArtworkFilters";

export default async function ArtworksPage() {
  const products = await getPublishedProducts(100);
  const categories = await getArtworkCategories();

  return (
    <main>
      <ArtworkFilters
        products={products}
        categories={categories}
      />
    </main>
  );
}