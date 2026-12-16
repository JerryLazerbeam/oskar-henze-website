"use client";

import { useState } from "react";
import type { Product, Category, Subcategory } from "../../types/products";
import ProductGrid from "./ProductGrid";
import styles from "./ArtworkFilters.module.css";

interface ArtworkFiltersProps {
  products: Product[];
  categories: Category[];
}

export default function ArtworkFilters({
  products,
  categories,
}: ArtworkFiltersProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSubcategory, setSelectedSubcategory] = useState("all");

  const availableSubcategories: Subcategory[] = Array.from(
    new Map(
      products
        .filter((product) =>
          selectedCategory === "all"
            ? true
            : product.category?.slug === selectedCategory,
        )
        .filter((product) => product.subcategory !== null)
        .map((product) => [product.subcategory!.slug, product.subcategory!]),
    ).values(),
  );

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" || product.category?.slug === selectedCategory;

    const matchesSubcategory =
      selectedSubcategory === "all" ||
      product.subcategory?.slug === selectedSubcategory;

    return matchesCategory && matchesSubcategory;
  });

  function handleCategoryChange(slug: string) {
    setSelectedCategory(slug);
    setSelectedSubcategory("all");
  }

  return (
    <section className={styles.filters}>
      <header className={styles.heading}>
        <h1>Artworks</h1>
      </header>
      <nav className={styles.categoryNav} aria-label="Filter by category">
        <button
          className={`${styles.categoryButton} ${
            selectedCategory === "all" ? styles.active : ""
          }`}
          type="button"
          onClick={() => handleCategoryChange("all")}
          aria-pressed={selectedCategory === "all"}
        >
          All
        </button>

        {[...categories]
          .sort((a, b) => {
            const order = ["originals", "drawings", "reproductions"];
            return order.indexOf(a.slug) - order.indexOf(b.slug);
          })
          .map((category) => (
            <button
              key={category.id}
              className={`${styles.categoryButton} ${
                selectedCategory === category.slug ? styles.active : ""
              }`}
              type="button"
              onClick={() => handleCategoryChange(category.slug)}
              aria-pressed={selectedCategory === category.slug}
            >
              {category.name}
            </button>
          ))}
      </nav>

      {selectedCategory !== "all" && availableSubcategories.length > 0 && (
        <nav
          className={styles.subcategoryNav}
          aria-label="Filter by subcategory"
        >
          <button
            className={`${styles.subcategoryButton} ${
              selectedSubcategory === "all" ? styles.subcategoryActive : ""
            }`}
            type="button"
            onClick={() => setSelectedSubcategory("all")}
            aria-pressed={selectedSubcategory === "all"}
          >
            All
          </button>

          {availableSubcategories.map((subcategory) => (
            <button
              key={subcategory.id}
              className={`${styles.subcategoryButton} ${
                selectedSubcategory === subcategory.slug
                  ? styles.subcategoryActive
                  : ""
              }`}
              type="button"
              onClick={() => setSelectedSubcategory(subcategory.slug)}
              aria-pressed={selectedSubcategory === subcategory.slug}
            >
              {subcategory.name}
            </button>
          ))}
        </nav>
      )}

      <ProductGrid
        products={filteredProducts}
        title={
          selectedSubcategory === "all" ? "All Artworks" : "Selected Artworks"
        }
      />
    </section>
  );
}
