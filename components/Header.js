"use client";
import { useState } from "react";
import Icon from "./Icon";
import LogoMark from "./LogoMark";
import Link from "next/link";

function Logo() { return <Link className="logo" href="/" aria-label="LaptopSouq home"><LogoMark/><b>Laptop<span>Souq</span></b></Link> }

export default function Header() {
  const [open,setOpen] = useState(false);
  return <header>
    <div className="announcement"><div className="shell"><span>Free UAE delivery on orders over AED 199</span><div><a href="/track-order/">Track order</a><a href="/bulk-quote/">Business enquiries</a></div></div></div>
    <div className="nav shell">
      <Logo/>
      <nav className={open ? "open" : ""} aria-label="Main navigation">
        <a href="/shop/">Shop</a><Link href="/services/">Services</Link><a href="/repair/">Repair by brand</a><a href="/blog/">Blog</a><a href="/about-us/">About</a><a href="/contact-us/">Contact</a>
      </nav>
      <div className="nav-actions"><a className="phone" href="tel:+971501234567">+971 50 123 4567</a><a href="/my-account/" aria-label="My account">◎</a><a className="cart-link" href="/cart/" aria-label="Cart"><Icon name="cart" size={22}/><span>2</span></a><button className="menu" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open ? "×" : "☰"}</button></div>
    </div>
  </header>
}
