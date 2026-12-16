import styles from "./Contact.module.css";
import StoreBenefits from "../../components/home/StoreBenefits";

const subjects = [
  "General Inquiry",
  "Artwork Inquiry",
  "Original Artwork",
  "Fine Art Reproductions",
  "Commission Inquiry",
  "Exhibition & Collaboration",
  "Other",
];

export default function ContactPage() {
  return (
    <>
      <section className={styles.contact}>
        <header className={styles.header}>
          <h1>Contact</h1>
          <p className={styles.intro}>An invitation to connect.</p>
          <p className={styles.description}>
            Whether you are interested in an artwork, have an exhibition
            inquiry or simply wish to get in touch, I would be pleased to hear
            from you.
          </p>
        </header>

        <form className={styles.form}>
          <div className={styles.nameFields}>
            <div className={styles.field}>
              <label htmlFor="firstName">
                First Name <small>(required)</small>
              </label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                autoComplete="given-name"
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="lastName">
                Last Name <small>(required)</small>
              </label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                autoComplete="family-name"
                required
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="email">
              Email Address <small>(required)</small>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="phone">Phone</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+46"
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="other">Other</label>
            <input
              id="other"
              name="other"
              type="text"
              placeholder="Instagram, WhatsApp, etc."
            />
          </div>

          <fieldset className={styles.subject}>
            <legend>Subject of Your Inquiry</legend>

            <div className={styles.subjectOptions}>
              {subjects.map((subject) => (
                <label key={subject} className={styles.subjectOption}>
                  <input
                    type="radio"
                    name="subject"
                    value={subject}
                    required
                  />
                  <span>{subject}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className={styles.field}>
            <label htmlFor="message">
              Message <small>(required)</small>
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="attachments">Attachments</label>

            <label className={styles.fileUpload} htmlFor="attachments">
              <span className={styles.plus}>+</span>
              <span>Add File(s)</span>
            </label>

            <input
              id="attachments"
              name="attachments"
              type="file"
              multiple
              className={styles.fileInput}
            />
          </div>

          <button type="submit" className={styles.submitButton}>
            Send Message
          </button>
        </form>
      </section>

      <StoreBenefits />
    </>
  );
}