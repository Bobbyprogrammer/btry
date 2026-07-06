import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CheckoutForm from "@/components/CheckoutForm";

export const metadata: Metadata = { title: "Secure Checkout | LaptopSouq", description: "Complete your LaptopSouq order securely.", robots: { index: false, follow: false } };
export default function CheckoutPage(){return <><Header/><CheckoutForm/><Footer/></>}
