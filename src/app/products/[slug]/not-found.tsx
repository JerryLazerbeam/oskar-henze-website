import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <div className={styles.overlay}>
      <div className={styles.popup}>
        <h1 id="nf-title" className={styles.title}>
          Konstverket hittades inte
        </h1>
        <p className={styles.title}>
          Det verkar som att det konstverk du söker inte finns.
        </p>
        <Link href="/" className={styles.button}>
          Tillbaka till startsidan
        </Link>
      </div>
    </div>
  );
}
