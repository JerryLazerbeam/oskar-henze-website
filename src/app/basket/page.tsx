"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "../../context/CartContext";
import StoreBenefits from "../../components/home/StoreBenefits";
import styles from "./Basket.module.css";

export default function BasketPage() {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice } =
    useCart();

  if (items.length === 0) {
    return (
      <>
        <section className={styles.container}>
          <h1>Your basket</h1>
          <p>Your basket is empty.</p>
          <Link href="/artworks" className={styles.continueButton}>
            Continue shopping
          </Link>
        </section>

        <StoreBenefits />
      </>
    );
  }

  return (
    <>
      <main className={styles.container}>
        <h1>Your basket</h1>

        <div className={styles.cart}>
          <div className={styles.items}>
            {items.map(({ product, quantity }) => {
              const scale = Math.min(
                120 / product.imageWidth,
                180 / product.imageHeight,
                1,
              );

              const displayWidth = Math.round(product.imageWidth * scale);
              const displayHeight = Math.round(product.imageHeight * scale);

              return (
                <article key={product.id} className={styles.item}>
                  <div className={styles.imageWrap}>
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={displayWidth}
                      height={displayHeight}
                      style={{
                        width: `${displayWidth}px`,
                        height: `${displayHeight}px`,
                      }}
                      className={styles.image}
                    />
                  </div>

                  <div className={styles.info}>
                    <h2>{product.name}</h2>
                    <p>{product.artist}</p>
                    <p>{product.price} kr</p>

                    <div className={styles.controls}>
                      <button
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        aria-label="Minska antal"
                      >
                        −
                      </button>

                      <span>{quantity}</span>

                      <button
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        aria-label="Öka antal"
                      >
                        +
                      </button>

                      <button
                        onClick={() => removeFromCart(product.id)}
                        className={styles.remove}
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  <p className={styles.subtotal}>
                    {product.price * quantity} kr
                  </p>
                </article>
              );
            })}
          </div>

          <aside className={styles.summary}>
            <h2>Orderview</h2>

            <div className={styles.total}>
              <span>Total</span>
              <strong>{totalPrice} kr</strong>
            </div>

            <Link href="/checkout" className={styles.checkoutButton}>
              To checkout
            </Link>

            <button onClick={clearCart} className={styles.clearButton}>
              Empty basket
            </button>
          </aside>
        </div>
      </main>

      <StoreBenefits />
    </>
  );
}
