import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import NewBadge from "./NewBadge";
import type { Product } from "../../types/products";
import styles from "./ProductDetail.module.css";
import FavoriteButton from "./FavoriteButton";
import AddToCartButton from "./AddToCartButton";

export default function ProductDetail({ product }: { product: Product }) {
  const isLandscape = product.imageWidth > product.imageHeight;

  const formattedPrice = new Intl.NumberFormat("sv-SE").format(product.price);

  return (
    <section className={styles.container}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <ChevronRight size={12} />
        <Link href="/artworks">Artworks</Link>
        <ChevronRight size={12} />
        <span>{product.name}</span>
      </nav>

      <article className={styles.detail}>
        <div className={styles.gallery}>
          <div
            className={`${styles.imageWrap} ${
              isLandscape ? styles.landscape : styles.portrait
            }`}
            style={{
              aspectRatio: `${product.imageWidth} / ${product.imageHeight}`,
              width: `min(100%, calc(var(--image-max-height) * ${product.imageWidth / product.imageHeight}))`,
            }}
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 55vw"
              className={styles.image}
            />

            <NewBadge publicationDate={product.publicationDate} />

            <FavoriteButton productId={product.id} />
          </div>
        </div>

        <div className={styles.info}>
          <span className={styles.eyebrow}>Artwork</span>

          <h1>{product.name}</h1>

          <p className={styles.artist}>{product.artist}</p>

          <p className={styles.description}>{product.description}</p>

          <div className={styles.purchase}>
            <p className={styles.price}>{formattedPrice} SEK</p>

            <div className={styles.actions}>
              <AddToCartButton product={product} />
            </div>
          </div>

          <div className={styles.additionalInfo}>
            <details>
              <summary>Artwork details</summary>
              <p>Artist: {product.artist}</p>
              <p>Title: {product.name}</p>
            </details>

            <details>
              <summary>About the artist</summary>
              <Link href="/about">Discover more about {product.artist}</Link>
            </details>

            <details>
              <summary>Shipping & delivery</summary>
              <Link href="/contact">Contact us for delivery information</Link>
            </details>
          </div>
        </div>
      </article>
    </section>
  );
}
