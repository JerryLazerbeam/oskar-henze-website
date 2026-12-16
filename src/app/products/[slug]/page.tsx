import { notFound } from "next/navigation";
import ProductDetail from "../../../components/products/ProductDetail";
import SimilarProducts from "../../../components/products/SimilarProducts";
import {
  getProductBySlug,
  getSimilarProducts,
} from "../../../services/product.service";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  return { title: product?.name ?? "Konstverket hittades inte" };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const similar = await getSimilarProducts(slug);

  return (
    <>
      <ProductDetail product={product} />
      <SimilarProducts products={similar} />
    </>
  );
}
