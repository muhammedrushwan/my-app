import Image from "next/image";
import LikeButton from "./LikeButton";
import styles from "./about.module.css";

export const metadata = {
  title: "About Me",
  description: "A page about me and what I am learning",
};

export default function About() {
  return (
    <div className={styles.card}>
      <h1 className={styles.title}>About Me</h1>
      <Image src="/photo.jpeg" alt="My photo" width={200} height={200} />
      <p>I am a student who is learning Next.js.</p>
      <LikeButton />
    </div>
  );
}