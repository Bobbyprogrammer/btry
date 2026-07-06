import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import Link from "next/link";

const trust = [["clock","Same Day Service"],["shield","Warranty Available"],["badge","Genuine Parts"],["tech","Expert Technicians"],["truck","Pickup & Delivery"]];
const categories = [["battery","Laptop Batteries","/battery-brand/"],["charger","Laptop Chargers","/charger-brand/"],["laptop","Laptops","/laptops/"],["tools","Repair Services","/services/"]];
const services = [["screen","Screen Replacement"],["battery","Battery Replacement"],["drive","Data Recovery"],["ssd","SSD Upgrade"],["board","Motherboard Repair"]];
const products = [
  {type:"battery", title:"Dell Latitude Laptop Battery", price:"149", tag:"Best seller"},
  {type:"charger", title:"HP 65W USB-C Charger", price:"89", tag:"In stock"},
  {type:"laptop", title:"Lenovo ThinkPad T14", price:"1,299", tag:"Refurbished"},
  {type:"battery", title:"ASUS Replacement Battery", price:"179", tag:"New"},
];
const brands = ["DELL","hp","Lenovo","ASUS","acer","Apple","msi"];

export default function Home() {
  return <>
    <Header/>
    <main>
      <section className="hero">
        <div className="hero-copy shell">
          <span className="discount">30%<small>OFF</small></span>
          <p className="eyebrow">Smarter tech. Better value.</p>
          <h1>Renewed laptops.<br/>Ready for what’s next.</h1>
          <p className="hero-text">High performance, honest prices and quality you can trust—backed by local experts.</p>
          <a className="btn primary" href="/laptops/renewed/">Explore collection <Icon name="arrow" size={18}/></a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="glow"></div><div className="screen"><span></span></div><div className="keyboard"></div>
          <div className="floating-card"><b>Quality checked</b><span>42-point inspection</span></div>
        </div>
      </section>

      <section className="trust-bar shell" aria-label="Why shop with us">
        {trust.map(([icon,label]) => <div className="trust-item" key={label}><Icon name={icon}/><span>{label}</span></div>)}
      </section>

      <section className="section shell">
        <div className="section-head"><div><p className="eyebrow">Everything for your laptop</p><h2>Shop by category</h2></div><a href="/shop/">View all products <Icon name="arrow" size={16}/></a></div>
        <div className="category-grid">{categories.map(([icon,title,href]) => <Link className="category-card" href={href} key={title}><span className="icon-box"><Icon name={icon} size={42}/></span><h3>{title}</h3><span className="text-link">Shop now <Icon name="arrow" size={15}/></span></Link>)}</div>
      </section>

      <section className="services section">
        <div className="shell"><div className="section-head"><div><p className="eyebrow">Repair. Restore. Reuse.</p><h2>Expert repair services</h2></div><Link href="/services/">View all services <Icon name="arrow" size={16}/></Link></div>
          <div className="service-grid">{services.map(([icon,title]) => <Link className="service-card" href="/services/" key={title}><Icon name={icon} size={38}/><span>{title}</span><small>Book a repair</small></Link>)}</div>
        </div>
      </section>

      <section className="section shell">
        <div className="section-head"><div><p className="eyebrow">Chosen by customers</p><h2>Best selling products</h2></div><div className="carousel-arrows"><button aria-label="Previous">←</button><button aria-label="Next">→</button></div></div>
        <div className="product-grid">{products.map((p) => <article className="product-card" key={p.title}><span className="product-tag">{p.tag}</span><div className="product-visual"><Icon name={p.type} size={82}/></div><div className="stars">★★★★★ <span>(24)</span></div><h3>{p.title}</h3><p className="price">AED {p.price}</p><button className="btn secondary"><Icon name="cart" size={18}/> Add to cart</button></article>)}</div>
      </section>

      <section className="brand-section"><div className="shell"><div className="brand-intro"><p className="eyebrow">Find your perfect match</p><h2>Shop by brand</h2></div><div className="brand-row">{brands.map(b => <a href={`/brand/${b.toLowerCase()}/`} key={b}>{b}</a>)}</div></div></section>
    </main>
    <Footer/>
    <a className="whatsapp-float" href="https://wa.me/971501234567" aria-label="Chat on WhatsApp">⌁</a>
  </>;
}
