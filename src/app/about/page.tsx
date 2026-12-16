import styles from "./About.module.css";
import StoreBenefits from "../../components/home/StoreBenefits";

export default function AboutPage() {
  return (
    <>
      <main className={styles.about}>
        {/* INTRODUCTION */}
        <section className={styles.intro}>
          <span className={styles.eyebrow}>ABOUT THE ARTIST</span>

          <h1>Origins</h1>

          <div className={styles.introContent}>
            <div className={`${styles.image} ${styles.introImage}`}>
              <img
                src="https://res.cloudinary.com/j8xdes12/image/upload/v1797421776/OskarHenzeStudio.jpg"
                alt="Artist's studio with paintings and materials"
              />
              <span className={styles.imageCaption}>
                Studio, Novemeber 2026
              </span>
            </div>

            <div className={styles.introText}>
              <p>
                Born 1996 and raised in Västerås, Sweden, Oskar grew up in an
                environment where artistic pursuits were somewhat removed from
                everyday life. Yet an inclination towards making things was
                present from an early age. His grandmother, who kept a studio of
                her own, introduced him to art, art history and the experience
                of looking. Visits to museums and exhibitions became a natural
                part of his upbringing, offering an early encounter with a world
                that would gradually become his own.
              </p>

              <p>
                According to his grandmother, he had already begun painting in
                her studio as soon as he was able to hold a brush, although he
                has no recollection of those first encounters. What remains is a
                lifelong attraction to the image and its possibilities. This
                interest extended beyond painting, finding expression in music,
                film and photography.
              </p>

              <p>
                An early fascination with cinema and historical imagery
                gradually developed into an interest in older photography,
                particularly archival photographs documenting the Second World
                War. Through his grandfather, who had experienced the brutality
                of the war firsthand, history also carried a personal dimension.
                The photographs offered glimpses into lives, places and moments
                otherwise confined to the past, reinforcing an early curiosity
                about human existence and the passage of time.
              </p>

              <p>
                A formative artistic encounter came during his early teens, when
                he discovered Francis Bacon's Study After Velázquez's Portrait
                of Pope Innocent X (1953). The painting left a lasting
                impression, revealing how an image could convey something as
                visceral as a scream while retaining an undeniable sense of
                beauty. It introduced him to the possibility of finding beauty
                within the darker aspects of life.
              </p>

              <p>
                Alongside Bacon, the works of Rembrandt and Caravaggio,
                particularly their understanding of light and darkness, became
                enduring points of reference. Their ability to render the human
                figure with both physical presence and psychological depth
                resonated with his own desire to depict reality. In Rembrandt's
                portraits, especially, he found something that would remain
                central to his understanding of painting: the ability to convey
                an extraordinary sense of humanity through something as
                seemingly simple as a gaze.
              </p>
            </div>
          </div>
        </section>

        {/* THE ARTIST */}
        <section className={styles.artist}>
          <div className={`${styles.image} ${styles.artistImage}`}>
            <img
              src="https://res.cloudinary.com/j8xdes12/image/upload/v1797423913/IMG_5889.jpg"
              alt="Artist Practice"
            />
            <figcaption className={styles.imageCaption}>
              Henze working in the studio
            </figcaption>
          </div>

          <div className={styles.artistText}>
            <h1>Artistic Practice</h1>

            <p>
              At the centre of Oskar Henze's practice lies an ongoing
              exploration of human existence, psychological states and the
              relationship between the human figure, its surroundings and space.
              Working primarily with figurative subjects, his paintings examine
              the conditions of being human, often returning to themes of
              presence, vulnerability and the passage of time.
            </p>

            <p>
              Drawing on classical painting traditions, Henze approaches the
              image through observation rather than narrative. His subjects
              emerge from both deliberate study and encounters with everyday
              surroundings. Often beginning with an impression of a particular
              place or moment, he allows memory and personal perception to
              inform the image, altering and rearranging elements to convey
              something beyond its immediate appearance.
            </p>

            <p>
              Rather than offering clear narratives or fixed interpretations,
              his paintings seek to capture moments and psychological states
              that remain open to contemplation. Through atmosphere, restrained
              colour and a considered treatment of light, he explores the
              transient nature of existence and the quiet complexity of everyday
              life.
            </p>
          </div>
        </section>

        {/* CREATIVE PROCESS */}
        <section className={styles.process}>
          <div className={styles.processHeader}>
            <h1>Material & Technique</h1>

            <p>
              Working primarily in oil, Henze is drawn to the medium for its
              depth, versatility and enduring qualities. His approach is
              informed by the knowledge and techniques of classical painting
              traditions, though not by an intention to replicate their visual
              language. Instead, he looks to the past as a means of
              understanding the possibilities of paint, pigment and surface,
              using this knowledge to develop an independent approach to the
              medium.
            </p>

            <p>
              The process rarely begins with a fixed composition or
              predetermined outcome. Often emerging from an initial feeling or
              impression, a painting develops through references,
              experimentation and successive layers of paint. Transparency,
              opacity and the interaction between pigments become integral to
              this process, allowing the image to evolve through adjustments and
              unexpected discoveries.
            </p>

            <p>
              Materiality remains central to the finished work. Brushwork,
              pigment and the accumulation of layers are not merely means to an
              end, but qualities intended to remain perceptible within the
              image. For Henze, painting is an ongoing dialogue between
              intention and discovery, where technical understanding and
              intuition meet through the physical act of painting.
            </p>
          </div>

          <div className={styles.processImages}>
            <div className={`${styles.image} ${styles.processImageSmall}`}>
              <img
                src="https://res.cloudinary.com/j8xdes12/image/upload/v1797423920/IMG_6387.jpg"
                alt="Detail of an artwork"
              />
              <figcaption className={styles.imageCaption}>
                Detail of a painting in progress, 2026
              </figcaption>
            </div>
          </div>
        </section>

        {/* THE STUDIO */}
        <section className={styles.vision}>
          <div className={`${styles.image} ${styles.visionImage}`}>
            <img
              src="https://res.cloudinary.com/j8xdes12/image/upload/v1797423925/IMG_6097.jpg"
              alt="Studio workspace with paintings and materials"
            />
            <figcaption className={styles.imageCaption}>
              Intimate workspace photographed in the studio, 2026
            </figcaption>
          </div>

          <div className={styles.visionText}>
            <h1>The Studio</h1>

            <p>
              Henze's studio occupies the larger living space of his apartment,
              with the boundaries between everyday life and artistic practice
              remaining largely undefined. Rather than a separate or strictly
              organised workspace, it is an environment that continuously
              changes alongside the work. Paintings, materials and references
              move through the space, with little remaining in a fixed position
              for long.
            </p>

            <p>
              Several paintings are often developed simultaneously, their
              progress varying according to the demands of each work. The studio
              is a place of sustained attention, experimentation and return,
              where images are revisited and developed over time.
            </p>

            <p>
              Although much of the work takes place in solitude, the studio is
              not entirely removed from the presence of others. Above all, it is
              the time spent there that matters: the opportunity to remain with
              a painting, to reconsider it and to allow the work to unfold at
              its own pace.
            </p>
          </div>
        </section>
        <section className={styles.closing}>
          <h1> Exhibitions</h1>
          <p>
            In 2026, Oskar Henze held his first solo exhibition, närvaro, at
            Galleri SoHo in Västerås, Sweden.
          </p>
        </section>
      </main>

      <StoreBenefits />
    </>
  );
}
