"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "../../context/CartContext";
import StoreBenefits from "../../components/home/StoreBenefits";
import styles from "./Checkout.module.css";

export default function CheckoutPage() {
  const { items, totalPrice } = useCart();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (items.length === 0) {
    return (
      <main className={styles.container}>
        <h1>Checkout</h1>
        <p>Your basket is empty.</p>
        <Link href="/artworks" className={styles.backButton}>
          Continue shopping
        </Link>
      </main>
    );
  }

  if (submitted) {
    return (
      <main className={styles.container}>
        <div className={styles.confirmation}>
          <h1>Thank you!</h1>
          <p>
            Your order has been registered as a demonstration.
            No actual payment has been made.
          </p>
          <Link href="/artworks" className={styles.backButton}>
            Continue shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <>
      <main className={styles.container}>
        <h1>Checkout</h1>

        <div className={styles.checkoutLayout}>
          {/* Order overview */}

          <section className={styles.orderSection}>
            <h2>Order overview</h2>

            <div className={styles.orderTable}>
              <div className={styles.tableHeader}>
                <span>Product</span>
                <span>Quantity</span>
                <span>Price</span>
                <span>Total</span>
              </div>

              {items.map(({ product, quantity }) => {
                const scale = Math.min(
                  60 / product.imageWidth,
                  80 / product.imageHeight,
                  1,
                );

                const displayWidth = Math.round(
                  product.imageWidth * scale,
                );

                const displayHeight = Math.round(
                  product.imageHeight * scale,
                );

                return (
                  <div className={styles.orderItem} key={product.id}>
                    <div className={styles.product}>
                      <div className={styles.productImageWrap}>
                        <Image
                          src={product.image}
                          alt={product.name}
                          width={displayWidth}
                          height={displayHeight}
                          style={{
                            width: `${displayWidth}px`,
                            height: `${displayHeight}px`,
                          }}
                          className={styles.productImage}
                        />
                      </div>

                      <div>
                        <h3>{product.name}</h3>
                        <p>{product.artist}</p>
                      </div>
                    </div>

                    <span className={styles.quantity}>{quantity}</span>

                    <span>{product.price} kr</span>

                    <span className={styles.lineTotal}>
                      {product.price * quantity} kr
                    </span>
                  </div>
                );
              })}
            </div>

            <div className={styles.total}>
              <span>Total</span>
              <strong>{totalPrice} kr</strong>
            </div>
          </section>

          {/* Customer information */}

          <section className={styles.customerSection}>
            <h2>Customer information</h2>

            <form onSubmit={handleSubmit}>
              <div className={styles.nameFields}>
                <div className={styles.field}>
                  <label htmlFor="firstName">First name</label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="lastName">Last name</label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    required
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="email">E-mail</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                />
              </div>

              <fieldset className={styles.addressFields}>
                <legend>Address</legend>

                <div className={styles.field}>
                  <label htmlFor="street">Street address</label>
                  <input
                    id="street"
                    name="street"
                    type="text"
                    required
                  />
                </div>

                <div className={styles.addressBottom}>
                  <div className={styles.field}>
                    <label htmlFor="postalCode">Postal code</label>
                    <input
                      id="postalCode"
                      name="postalCode"
                      type="text"
                      required
                    />
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="city">City</label>
                    <input
                      id="city"
                      name="city"
                      type="text"
                      required
                    />
                  </div>
                </div>
              </fieldset>

              <label className={styles.newsletter}>
                <input type="checkbox" name="newsletter" />
                <span>
                  I would like to receive the newsletter
                </span>
              </label>

              <button type="submit" className={styles.buyButton}>
                Place order
              </button>
            </form>
          </section>
        </div>
      </main>

      <StoreBenefits />
    </>
  );
}