"use client";
import { Heart } from "lucide-react";
import styles from "./FavoriteButton.module.css";
import { useFavorites } from "../../context/FavoritesContext";

interface FavoriteButtonProps {
  productId: string;
}

export default function FavoriteButton({ productId }: FavoriteButtonProps) {
  const { favorites, toggleFavorite } = useFavorites();
  const isFavorite = favorites.includes(productId);
  return (
    <button
      type="button"
      className={styles.heart}
      aria-label={isFavorite ? "Delete from favorites" : "Add to favorites"}
      onClick={() => toggleFavorite(productId)}
    >
      <Heart
        size={22}
        strokeWidth={1.5}
        fill={isFavorite ? "currentColor" : "none"}
      />
    </button>
  );
}
