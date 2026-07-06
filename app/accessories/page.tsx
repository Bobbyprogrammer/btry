import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import StoreProgress from "@/components/StoreProgress";
import CatalogProductCard from "@/components/CatalogProductCard";

export const metadata: Metadata = { title: "Laptop Accessories in Dubai | LaptopSouq", description: "Shop laptop bags, stands, mice, hubs, webcams, cleaning kits, protectors and cables in the UAE." };

const types = [
  ["bag","Laptop Bags & Sleeves",26], ["stand","Stands & Cooling Pads",18], ["mouse","Mice & Keyboards",34], ["hub","USB Hubs & Adapters",27],
  ["webcam","Webcams & Headsets",22], ["clean","Cleaning Kits",15], ["protector","Screen Protectors",15], ["cable","Cables & Connectors",41],
];
const products = [["15.6-inch Laptop Sleeve","49","bag"],["Dual Fan Cooling Pad","89","stand"],["Wireless Mouse","59","mouse"],["USB-C 6-in-1 Hub","119","hub"]];

export default function AccessoriesPage() {
  return <><Header/><main className="store-page accessories-page">
    <section className="store-hero shell">
      <StoreProgress steps={["Select Type", "Browse Products", "Product Details"]} active={1}/>
      <div className="page-title"><p className="eyebrow">Accessories for every setup</p><h1>Shop laptop accessories</h1><p>Browse by type, not brand — most accessories work universally.</p></div>
      <div className="accessory-type-grid">{types.map(([icon,title,count]) => <a href="#browse-products" className="accessory-type" key={title}><span><Icon name={String(icon)} size={44}/></span><h3>{title}</h3><small>View {count} products</small></a>)}</div>
    </section>
    <section className="catalog-section" id="browse-products"><div className="shell"><div className="section-head"><div><p className="eyebrow">Popular picks</p><h2>Browse accessories</h2></div><select aria-label="Sort products"><option>Sort by popularity</option><option>Price: low to high</option><option>Price: high to low</option><option>New arrivals</option></select></div>
      <div className="catalog-layout"><aside className="filter-panel"><h3>Filter products</h3><fieldset><legend>Type</legend>{types.slice(0,5).map(([,title])=><label key={title}><input type="checkbox"/> {title}</label>)}</fieldset><fieldset><legend>Compatibility</legend><select><option>Universal</option><option>Dell</option><option>HP</option><option>Lenovo</option></select></fieldset><fieldset><legend>Price range</legend><input type="range" min="20" max="500" defaultValue="280"/><small>AED 20 — AED 500+</small></fieldset><p className="filter-note">ⓘ Brand compatibility is optional. Most accessories are universal.</p></aside><div className="catalog-grid">{products.map(([title,price,type])=><CatalogProductCard title={title} price={price} type={type} href="/product/dell-latitude-5420/" key={title}/>)}</div></div>
    </div></section>
  </main><Footer/><a className="whatsapp-float" href="https://wa.me/971501234567" aria-label="Chat on WhatsApp">◔</a></>;
}
