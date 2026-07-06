import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartView from "@/components/CartView";

export const metadata: Metadata = { title: "Your Cart | LaptopSouq", description: "Review your LaptopSouq cart before checkout.", robots: { index: false, follow: false } };
export default function CartPage(){return <><Header/><CartView/><Footer/></>}
