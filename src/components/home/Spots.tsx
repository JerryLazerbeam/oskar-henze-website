import styles from "./Spots.module.css";
import Link from "next/link";
import Image from "next/image";

const spots = [
  {
    id: 1,
    title: "Artworks",
    image:
      "https://res.cloudinary.com/j8xdes12/image/upload/fl_preserve_transparency/v1796208591/...and_the_earth_remains.jpg?_s=public-apps",
    href: "/artworks",
  },
  {
    id: 2,
    title: "The artist",
    image:
      "https://res.cloudinary.com/j8xdes12/image/upload/fl_preserve_transparency/v1796208567/Study1.jpg?_s=public-apps",
    href: "/about",
  },
  {
    id: 3,
    title: "Contact",
    image:
      "https://res.cloudinary.com/j8xdes12/image/upload/fl_preserve_transparency/v1796208587/passenger._VI.jpg?_s=public-apps",
    href: "/contact",
  },
];
export default function Spots() {
  return (
    <section className={styles.spots}>
      {spots.map((spot) => (
        <article key={spot.id}>
          <h2>{spot.title}</h2>
          <Image src={spot.image} alt={spot.title} width={600} height={400} />
          <Link href={spot.href}>{spot.title}</Link>
        </article>
      ))}
    </section>
  );
}
