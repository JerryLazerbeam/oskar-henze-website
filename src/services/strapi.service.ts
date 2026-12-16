const STRAPI_URL = process.env.STRAPI_URL || "http://localhost:1337";

export async function getStrapi<T>(path: string): Promise<T> {
  const response = await fetch(`${STRAPI_URL}/api${path}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Strapi request failed: ${response.status}`);
  }

  return response.json();
}

export async function getArtworks() {
  return getStrapi<{
    data: {
      id: number;
      documentId: string;
      name: string;
      sku: string;
      description: unknown;
      price: number;
      available: boolean;
    }[];
  }>("/artworks?populate=*");
}

export async function getCategories() {
  return getStrapi<{
    data: {
      id: number;
      documentId: string;
      name: string;
      slug: string;
    }[];
  }>("/categories");
}

export async function getArtworkCategories() {
  const response = await getCategories();

  return response.data;
}
