import styles from "./NewBadge.module.css";

interface NewBadgeProps {
  publicationDate: string;
}

export default function NewBadge({ publicationDate }: NewBadgeProps) {
  const today = new Date();
  const publishedDate = new Date(publicationDate);

  const difference = today.getTime() - publishedDate.getTime();
  const differenceInDays = difference / (1000 * 60 * 60 * 24);

  const isNew = differenceInDays >= 0 && differenceInDays <= 7;

  if (!isNew) {
    return null;
  }

  return <span className={styles.badge}>NYHET</span>;
}
