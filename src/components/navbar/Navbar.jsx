"use client";

import Link from 'next/link'
import React from 'react'
import styles from './navbar.module.css'

const links = [
  {
    id: 1,
    title: "Home",
    url: "/"
  },
  {
    id: 2,
    title: "About",
    url: "/about"
  },
  {
    id: 3,
    title: "Portfolio",
    url: "/portfolio"
  },
  {
    id: 4,
    title: "Blog",
    url: "/blog"
  },
  {
    id: 5,
    title: "Contact",
    url: "/contact"
  },
  {
    id: 6,
    title: "Dashboard",
    url: "/dashboard"
  }
]

const Navbar = () => {
  return (
    <div className={styles.container}>
      <Link href="/" className={styles.logo}>
        Uvindu
      </Link>
      <div className={styles.container1}>
        {links.map(link => (
          <Link key={link.id} href={link.url}>{link.title}</Link>
        ))}

        <button  className={styles.logout}
        onClick={()=>{
          console.log("Logout");
        }}
        >Logout</button>
        </div>
    </div>
  )
}

export default Navbar
