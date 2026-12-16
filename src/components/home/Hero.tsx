import styles from "./Hero.module.css";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <h1>Transience</h1>
      <p>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Explicabo
        dolore accusantium asperiores molestiae nam, deleniti maiores vero
        consequatur accusamus ipsam vitae iste, voluptatum officia velit,
        inventore optio labore fugit! Fuga!
      </p>
      <Image
        src="https://res.cloudinary.com/j8xdes12/image/upload/fl_preserve_transparency/v1796821353/b27017a9-2a13-449a-8d19-0c2c2194fd62.jpg?_s=public-apps"
        alt="Hero"
        width={3152}
        height={2164}
        loading="eager"
      ></Image>
      <Link href="/artworks">Explore artworks</Link>
    </section>
  );
}
