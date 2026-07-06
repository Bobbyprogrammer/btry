import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StoreProgress from "@/components/StoreProgress";

export const metadata: Metadata = { title: "Shop Laptop Batteries & Chargers by Brand | LaptopSouq", description: "Choose your laptop brand, then find compatible batteries and chargers with UAE delivery." };

const brands = [
  ["DELL", 83], ["hp", 64], ["Lenovo", 91], ["ASUS", 58],
  ["acer", 47], ["Apple", 36], ["msi", 29], ["Microsoft", 18],
];

export default function BatteryBrandPage() {
  return <><Header/><main className="store-page">
    <section className="store-hero shell">
      <StoreProgress steps={["Select Brand", "Select Category", "Browse Products", "Product Details"]} active={1}/>
      <div className="page-title"><p className="eyebrow">Find the exact fit</p><h1>Select your laptop brand</h1><p>Start with the brand on your laptop. We’ll show only compatible batteries and chargers.</p></div>
      <label className="brand-search"><span>⌕</span><input type="search" placeholder="Search brands..." aria-label="Search brands"/></label>
      <div className="brand-select-grid">
        {brands.map(([brand,count]) => <a href="/product-category/battery-dell/" className="brand-select-card" key={brand}>
          <strong>{brand}</strong><span>View {count} products</span><small>Choose brand →</small>
        </a>)}
      </div>
    </section>
    <section className="category-choice"><div className="shell category-choice-inner"><div><p className="eyebrow">Next step</p><h2>What do you need?</h2><p>Select your category after choosing a brand.</p></div><div className="choice-cards"><a href="/product-category/battery-dell/"><span className="choice-art battery-shape"/><b>Laptop Batteries</b><small>128 items</small></a><a href="/product-category/charger-dell/"><span className="choice-art charger-shape"/><b>Laptop Chargers</b><small>74 items</small></a></div></div></section>
  </main><Footer/><a className="whatsapp-float" href="https://wa.me/971501234567" aria-label="Chat on WhatsApp">◔</a></>;
}
