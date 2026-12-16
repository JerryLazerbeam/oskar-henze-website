"use client";

import { useCart } from "../../context/CartContext";
import type { Product } from "../../types/products";
import { ShoppingBag } from "lucide-react";
import styles from "./AddToCartButton.module.css";

interface Props {
  product: Product;
}

export default function AddToCartButton({ product }: Props) {
  const { addToCart } = useCart();

  return (
    <button
      type="button"
      className={styles.button}
      onClick={() => addToCart(product)}
    >
      <ShoppingBag size={18} strokeWidth={1.5} />
      Add to basket
    </button>
  );
}
