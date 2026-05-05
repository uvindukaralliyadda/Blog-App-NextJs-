import React from 'react'
import Image from 'next/image';
import styles from './footer.module.css';

const socialMediaLinks = [
  {
    id: 1,
    name: "Facebook",
    image: "/1.png",
    url: "https://www.facebook.com/uvindu.karalliyadda"
  },
  {
    id: 2,
    name: "Instagram",
    image: "/2.png",
    url: "https://instagram.com/"
  },
  {
    id: 3,
    name: "Twitter",
    image: "/3.png",
    url: "https://twitter.com/"
  },
  {
    id: 4,
    name: "YouTube",
    image: "/4.png",
    url: "https://youtube.com/"
  }
];

const Footer = () => {
  return (
    <div className={styles.container}>
      <div>&copy; {new Date().getFullYear()} Uvindu Karalliyadda All rights reserved.</div>
      <div className={styles.container1}>
        {socialMediaLinks.map(link => (
          <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer">
            <Image alt={link.name} src={link.image} width={15} height={15} />
          </a>
        ))}
      </div>
    </div>
  )
}

export default Footer
