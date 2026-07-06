import Link from "next/link";
import LogoMark from "./LogoMark";

const columns = [
  ["Products", ["Laptop Batteries", "Laptop Chargers", "Laptops", "Accessories", "All Products"]],
  ["Services", ["Screen Replacement", "Battery Replacement", "Data Recovery", "SSD Upgrade", "All Services"]],
  ["Quick links", ["About us", "Track Order", "Bulk Enquiries", "Blog", "Contact us"]],
  ["Policies", ["Shipping Policy", "Returns & Refunds", "Warranty Policy", "Privacy Policy", "Terms & Conditions"]],
];

export default function Footer() {
  return (
    <footer>
      <div className="shell footer-top">
        <div className="footer-brand">
          <Link className="logo light" href="/">
            <LogoMark />
            <b>Laptop<span>Souq</span></b>
          </Link>
          <p>Your trusted source for laptops, parts and expert repair across Dubai and the UAE.</p>
          <div className="socials"><a href="#">f</a><a href="#">◎</a><a href="#">▶</a></div>
        </div>
        {columns.map(([title, links]) => (
          <div className="footer-column" key={title}>
            <h3>{title}</h3>
            {links.map((link) => <a href="#" key={link}>{link}</a>)}
          </div>
        ))}
        <div className="footer-contact">
          <h3>Visit or contact us</h3>
          <p><b>Call</b><br/>+971 50 123 4567</p>
          <p><b>Email</b><br/>hello@laptopsouq.ae</p>
          <p><b>Store</b><br/>Al Quoz Industrial Area 1<br/>Dubai, UAE</p>
          <p><b>Hours</b><br/>Mon-Sat, 9 AM-7 PM</p>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="shell"><span>© 2026 LaptopSouq.ae. All rights reserved.</span><span>Secure payments · Prices include VAT</span></div>
      </div>
    </footer>
  );
}
