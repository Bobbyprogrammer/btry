import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LaptopProductDetails from "@/components/LaptopProductDetails";
import Link from "next/link";

export const metadata: Metadata = { title: "Dell Latitude 5420 Laptop | LaptopSouq", description: "Configure and buy the Dell Latitude 5420 laptop with UAE delivery and local warranty." };
export function generateStaticParams() { return [{ slug: "dell-latitude-5420" }]; }

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  await params;
  return <><Header/><main className="product-page shell"><nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>›</span><Link href="/laptops/">Laptops</Link><span>›</span><Link href="/brand/dell/">Dell</Link><span>›</span><b>Dell Latitude 5420</b></nav><LaptopProductDetails/></main><section className="product-bottom-trust"><div className="shell"><span>◉ 100% Genuine Products<small>Official & authentic</small></span><span>▣ Secure Checkout<small>Your data is safe</small></span><span>◔ Dedicated Support<small>WhatsApp & Call</small></span></div></section><Footer/><a className="whatsapp-float" href="https://wa.me/971501234567" aria-label="Chat on WhatsApp">◔</a></>;
}
