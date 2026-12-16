export interface Category {
  id: number;
  name: string;
  slug: string;
}
export interface Subcategory {
  id: number;
  name: string;
  slug: string;
}

export interface Product {
  id: string;
  name: string;
  artist: string;
  description: string;
  price: number;
  image: string;
  imageWidth: number;
  imageHeight: number;
  slug: string;
  sku: string;
  publicationDate: string;
  category: Category | null;
  subcategory: Subcategory | null;
}
