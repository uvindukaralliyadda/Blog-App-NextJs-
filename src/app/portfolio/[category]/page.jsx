import React from 'react'
import styles from './page.module.css'
import Breadcrumbs from '@/components/Breadcrumbs/Breadcrumbs';
import Button from '@/components/Button/Button';
import Image from 'next/image';

const Category = async ({ params }) => {
  const { category } = await params;

  return (
    <div classname={styles.container}>
      <Breadcrumbs />
      <h1 className={styles.cattitle}>{category}</h1>

      <div className={styles.item}>
        <div className={styles.content}>
          <h1 className={styles.title}>Test</h1>
          <p className={styles.desc}>Lorem ipsum dolor sit amet consectetur 
            adipisicing elit. Quas, rerum neque delectus hic 
            blanditiis alias. Quam laudantium blanditiis quod 
            maiores atque architecto, alias debitis aliquam 
            ipsa minus nostrum accusantium facere?</p>
            <Button text="See More" url="/portfolio/test" />
        </div>
        <div className={styles.imgContainer}>
          <Image src="/illustration.png" alt="img1" fill={true} className={styles.img} />
        </div>
      </div>
    </div> 
    
  );
};

export default Category;