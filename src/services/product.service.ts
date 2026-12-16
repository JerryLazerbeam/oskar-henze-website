import type { Product, Category, Subcategory } from "../types/products";
import { getStrapi } from "./strapi.service";

interface StrapiImageFormat {
  url: string;
  width: number;
  height: number;
}

interface StrapiImage extends StrapiImageFormat {
  formats?: {
    medium?: StrapiImageFormat;
    large?: StrapiImageFormat;
  };
}

interface StrapiArtwork {
  id: number;
  documentId: string;
  name: string;
  sku: string;
  slug: string;
  artist: string;
  description: {
    type: string;
    children?: { text?: string }[];
  }[];
  price: number;
  publicationDate: string;
  available: boolean;
  image: StrapiImage | null;
  category: Category | null;
  subcategory: Subcategory | null;
}

interface StrapiResponse {
  data: StrapiArtwork[];
}

function mapArtwork(artwork: StrapiArtwork): Product {
  const description =
    artwork.description
      ?.map(
        (block) =>
          block.children?.map((child) => child.text ?? "").join("") ?? "",
      )
      .join("\n") ?? "";

  const image = artwork.image?.formats?.medium ?? artwork.image;

  return {
    id: artwork.documentId,
    name: artwork.name,
    artist: artwork.artist,
    description,
    price: artwork.price,
    image: image?.url ?? "",
    imageWidth: image?.width || 800,
    imageHeight: image?.height || 800,
    slug: artwork.slug,
    sku: artwork.sku,
    publicationDate: artwork.publicationDate,
    category: artwork.category
      ? {
          id: artwork.category.id,
          name: artwork.category.name,
          slug: artwork.category.slug,
        }
      : null,
    subcategory: artwork.subcategory
      ? {
          id: artwork.subcategory.id,
          name: artwork.subcategory.name,
          slug: artwork.subcategory.slug,
        }
      : null,
  };
}

async function fetchArtworks(): Promise<Product[]> {
  const response = await getStrapi<StrapiResponse>(
    "/artworks?populate=*&pagination[pageSize]=100",
  );

  return response.data.map(mapArtwork);
}

export async function getProductBySlug(
  slug: string,
): Promise<Product | undefined> {
  const products = await fetchArtworks();
  return products.find((product) => product.slug === slug);
}

export async function getSimilarProducts(
  slug: string,
  limit = 6,
): Promise<Product[]> {
  const products = await fetchArtworks();

  return products.filter((product) => product.slug !== slug).slice(0, limit);
}

export async function getPublishedProducts(limit = 8): Promise<Product[]> {
  const products = await fetchArtworks();
  const today = new Date().toISOString().slice(0, 10);

  return products
    .filter((product) => product.publicationDate <= today)
    .sort((a, b) => b.publicationDate.localeCompare(a.publicationDate))
    .slice(0, limit);
}

export async function getAllPublishedProducts(): Promise<Product[]> {
  const products = await fetchArtworks();
  const today = new Date().toISOString().slice(0, 10);

  return products
    .filter((product) => product.publicationDate <= today)
    .sort((a, b) => b.publicationDate.localeCompare(a.publicationDate));
}

export async function searchProducts(query: string): Promise<Product[]> {
  if (!query.trim()) {
    return [];
  }

  const products = await fetchArtworks();
  const today = new Date().toISOString().slice(0, 10);

  return products.filter(
    (product) =>
      product.name.toLowerCase().includes(query.toLowerCase()) &&
      product.publicationDate <= today,
  );
}
