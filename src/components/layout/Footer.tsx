import styles from "./Footer.module.css";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <h2>Oskar Henze</h2>
      <h3>Navigation</h3>
      <nav aria-label="Navigation">
        <ul>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/artworks">Artworks</Link>
          </li>
        </ul>
      </nav>
      <h3>Information</h3>
      <nav aria-label="Information">
        <ul>
          <li>
            <Link href="/about">About Oskar Henze</Link>
          </li>
          <li>
            <Link href="/contact">Contact</Link>
          </li>
        </ul>
      </nav>
      <hr />
      <p>© {new Date().getFullYear()} Oskar Henze</p>
    </footer>
  );
}
