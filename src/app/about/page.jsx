import React from 'react'
import styles from "./page.module.css";
import Image from 'next/image';
import Button from '@/components/Button/Button';

const About = () => {
  return (
    <div className={styles.container}>
      <div className={styles.imgContainer}>
        <Image src="/websites.jpg" alt="About Us" fill={true} className={styles.img}/>
        <div className={styles.imgText}>
          <h1 className={styles.imgTitle}>Who We Are</h1>
          <h2 className={styles.imgDesc}>Learn more about our company and mission</h2>
        </div>
      </div>
      <div className={styles.textContainer}>
        <div className={styles.item}>
          <h2 className={styles.title}>Who We Are?</h2>
          <p className={styles.desc}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit, praesentium voluptatem, 
            saepe cumque nostrum <br/>ipsam libero accusantium illum veritatis cum quisquam, 
            a debitis adipisci. Corrupti, soluta alias. Repellat, vero accusantium.
            <br/>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit, praesentium voluptatem, 
            saepe cumque nostrum <br/>ipsam libero accusantium illum veritatis cum quisquam, 
            a debitis adipisci. Corrupti, soluta alias. Repellat, vero accusantium.
            <br/>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit, praesentium voluptatem, 
            saepe cumque nostrum <br/>ipsam libero accusantium illum veritatis cum quisquam, 
            a debitis adipisci. Corrupti, soluta alias. Repellat, vero accusantium.</p>
        </div>
        <div className={styles.item}>
          <h2 className={styles.title}>What We Do?</h2>
          <p className={styles.desc}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit, praesentium voluptatem, 
            saepe cumque nostrum <br/>ipsam libero accusantium illum veritatis cum quisquam, 
            a debitis adipisci. Corrupti, soluta alias. Repellat, vero accusantium.</p>
            <ul>
              <li>Work 1</li>
              <li>Work 2</li>
              <li>Work 3</li> 
              <li>Work 4</li>
            </ul>
            <Button text="Contact" url="/contact"/>
        </div>
      </div>
    </div>
  )
}

export default About
