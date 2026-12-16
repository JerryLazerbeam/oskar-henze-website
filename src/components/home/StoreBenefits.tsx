import { Brush, Frame, CalendarDays } from "lucide-react";
import styles from "./StoreBenefits.module.css";

export default function StoreBenefits() {
  return (
    <section className={styles.storeBenefits}>
      <article>
        <Brush size={28} strokeWidth={1.5} />
        <h3>Original Art</h3>
        <p>Each original artwork is a unique creation, developed with patience, precision and a deep commitment to the artistic process.</p>
      </article>

      <article>
        <Frame size={28} strokeWidth={1.5} />
        <h3>Fine Art Reproductions</h3>
        <p>Faithful reproductions, carefully produced to preserve the character, detail and integrity of each original artwork.</p>
      </article>

      <article>
        <CalendarDays size={28} strokeWidth={1.5} />
        <h3>Exhibitions & News</h3>
        <p>Discover new works, upcoming exhibitions and insights into the artist's ongoing creative journey.</p>
      </article>
    </section>
  );
}