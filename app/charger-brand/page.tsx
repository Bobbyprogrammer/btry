import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import StoreProgress from "@/components/StoreProgress";
import Link from "next/link";

export const metadata: Metadata = { title: "Shop Laptop Chargers by Brand | LaptopSouq", description: "Find original and compatible laptop chargers by brand, wattage and connector type." };

const brands = [["DELL",64],["hp",57],["Lenovo",72],["ASUS",43],["acer",31],["Apple",28],["msi",19],["Microsoft",16]];
const chargerTypes = [["65W USB-C","Universal Power Delivery"],["65W Smart Pin","For everyday laptops"],["90W High Power","For performance models"]];

export default function ChargerBrandPage(){return <><Header/><main className="store-page">
  <section className="store-hero shell"><StoreProgress steps={["Select Brand","Select Charger","Browse Products","Product Details"]} active={1}/><div className="page-title"><p className="eyebrow">Safe power. Exact compatibility.</p><h1>Find your laptop charger</h1><p>Choose your laptop brand to see the correct wattage, connector and compatible models.</p></div><label className="brand-search"><span>⌕</span><input type="search" placeholder="Search charger brands..." aria-label="Search charger brands"/></label><div className="brand-select-grid">{brands.map(([brand,count])=><a href="#charger-types" className="brand-select-card" key={brand}><strong>{brand}</strong><span>{count} compatible chargers</span><small>Choose brand →</small></a>)}</div></section>
  <section className="charger-types category-choice" id="charger-types"><div className="shell"><div className="section-head"><div><p className="eyebrow">Popular options</p><h2>Choose your charger type</h2></div><a href="/shop/">View all chargers →</a></div><div className="charger-type-grid">{chargerTypes.map(([title,desc],i)=><Link href="/product/dell-latitude-5420/" key={title}><span className="charger-product-art"><Icon name="charger" size={64}/><i>{i===0?"USB-C":i===1?"PIN":"90W"}</i></span><h3>{title}</h3><p>{desc}</p><b>From AED {i===2?129:89}</b><small>Explore chargers →</small></Link>)}</div></div></section>
  <section className="compatibility-callout shell"><Icon name="shield" size={42}/><div><h3>Not sure which charger fits?</h3><p>Send us your laptop model or a photo of the old charger label on WhatsApp. Our team will confirm compatibility.</p></div><a className="btn btn-whatsapp" href="https://wa.me/971501234567">Ask on WhatsApp</a></section>
  </main><Footer/><a className="whatsapp-float" href="https://wa.me/971501234567" aria-label="Chat on WhatsApp">◔</a></>}
