import Image from "next/image";
import styles from "./page.module.css";
import Button from "@/components/Button/Button";
export default function Home() {
  return (
    <div className={styles.container}>
      <div className={styles.text}>
        <h1>Better design for your digital products.</h1>
        <p>Turning your idea into reality. We bring together the teams from the global tech industry.</p>
        <Button text="See Our Works" url="/portfolio" />
      </div>

      <div className={styles.item}>
      <Image src="/hero.png" alt="Description" width={500} height={500} className={styles.img} />
    </div>
    </div>
  );
}
