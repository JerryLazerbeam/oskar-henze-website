"use client";
import Link from "next/link";
import Image from "next/image";
import styles from "./Header.module.css";
import { Search, Heart, ShoppingBag } from "lucide-react";
import { useCart } from "../../context/CartContext";

export default function Header() {
  const { totalItems } = useCart();
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo}>
        <Image src="/images/ikon1.png" alt="" width={60} height={60} />
        <span>Oskar Henze</span>
      </Link>
      <nav>
        <ul>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/artworks">Artworks</Link>
          </li>
          <li>
            <Link href="/about">About Oskar Henze</Link>
          </li>
          <li>
            <Link href="/contact">Contact</Link>
          </li>
        </ul>
      </nav>
      <form action="/search" method="GET">
        <input
          type="search"
          name="q"
          aria-label="Search artworks"
          placeholder="Search artworks..."
        />
        <button type="submit" aria-label="Search">
          <Search size={22} strokeWidth={1.5} />
        </button>
      </form>
      <div>
        <Link href="/favorites" aria-label="Favorites">
          <Heart size={22} strokeWidth={1.5} />
        </Link>
        <Link href="/basket" aria-label={`Shopping Cart, ${totalItems} items`}>
          <ShoppingBag size={22} strokeWidth={1.5} />
          {totalItems > 0 && (
            <span className={styles.cartCount}>{totalItems}</span>
          )}
        </Link>
      </div>
    </header>
  );
}
