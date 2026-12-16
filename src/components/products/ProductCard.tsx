import Image from "next/image";
import Link from "next/link";
import NewBadge from "./NewBadge";
import type { Product } from "../../types/products";
import styles from "./ProductCard.module.css";
import FavoriteButton from "./FavoriteButton";
import AddToCartButton from "./AddToCartButton";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className={styles.card}>
      <div
        className={styles.imageWrap}
        style={{
          aspectRatio: `${product.imageWidth} / ${product.imageHeight}`,
        }}
      >
        <Link href={`/products/${product.slug}`}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
            className={styles.image}
          />
          <NewBadge publicationDate={product.publicationDate} />
        </Link>

        <FavoriteButton productId={product.id} />
      </div>

      <Link href={`/products/${product.slug}`}>
        <div className={styles.row}>
          <span className={styles.title}>{product.name}</span>
          <span>{product.price} SEK</span>
        </div>

        <span className={styles.artist}>{product.artist}</span>
      </Link>

      <AddToCartButton product={product} />
    </article>
  );
}
