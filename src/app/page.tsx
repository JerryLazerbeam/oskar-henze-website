import Hero from "../components/home/Hero";
import Spots from "../components/home/Spots";
import ProductGrid from "../components/products/ProductGrid";
import StoreBenefits from "../components/home/StoreBenefits";
import { getPublishedProducts } from "../services/product.service";

export const metadata = { title: "Oskar Henze", icons: "/images/ikon1.png" };

export default async function Page() {
  const products = await getPublishedProducts();
  return (
    <>
      <Hero />

      <Spots />

      <ProductGrid products={products} title="Selected artworks" />

      <StoreBenefits />
    </>
  );
}
