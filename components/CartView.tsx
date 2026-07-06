"use client";
import { useState } from "react";
import Icon from "./Icon";
import Link from "next/link";

const seedItems = [
  { id: 1, title: "Dell Inspiron 15 3521 Laptop Battery", brand: "Dell", model: "MR90Y", price: 189, type: "battery" },
  { id: 2, title: "HP 65W Laptop Charger", brand: "HP", model: "HSTNN-DA40", price: 119, type: "charger" },
  { id: 3, title: "Laptop Sleeve Bag 15.6 Inch", brand: "GearUp", model: "LS-156", price: 59, type: "bag" },
];

export default function CartView() {
  const [items,setItems] = useState(seedItems.map(item => ({...item, quantity: 1})));
  const [service,setService] = useState(false);
  const [promo,setPromo] = useState("");
  const [discount,setDiscount] = useState(0);
  const update = (id:number, amount:number) => setItems(current => current.map(item => item.id === id ? {...item, quantity: Math.max(1,item.quantity + amount)} : item));
  const subtotal = items.reduce((sum,item) => sum + item.price * item.quantity,0) + (service ? 80 : 0);
  const delivery = items.length ? 15 : 0;
  const total = Math.max(0, subtotal + delivery - discount);
  return <main className="cart-page shell">
    <div className="cart-heading"><h1>Your Cart <small>({items.length} items)</small></h1><Link href="/laptops/">← Continue Shopping</Link></div>
    <div className="cart-layout"><div>
      <section className="cart-items">{items.length ? items.map(item => <article className="cart-item" key={item.id}>
        <div className="cart-item-art"><Icon name={item.type} size={64}/></div><div className="cart-item-name"><h3>{item.title}</h3><p><span>{item.brand}</span> Model: {item.model}</p></div><div className="quantity"><small>Quantity</small><div><button onClick={()=>update(item.id,-1)} aria-label={`Decrease ${item.title}`}>−</button><b>{item.quantity}</b><button onClick={()=>update(item.id,1)} aria-label={`Increase ${item.title}`}>+</button></div></div><div className="cart-unit"><small>Unit Price</small><span>AED {item.price}.00</span></div><div className="cart-line"><small>Total</small><b>AED {item.price * item.quantity}.00</b></div><button className="remove-item" onClick={()=>setItems(current=>current.filter(x=>x.id!==item.id))} aria-label={`Remove ${item.title}`}>×</button>
      </article>) : <div className="empty-cart"><Icon name="cart" size={48}/><h2>Your cart is empty</h2><Link className="btn primary" href="/laptops/">Start shopping</Link></div>}</section>
      <section className={`service-upsell ${service ? "added" : ""}`}><span><Icon name="tools" size={36}/></span><div><h3>Need it installed?</h3><p>Add professional Battery Replacement Service — tested and verified.</p></div><strong>AED 80</strong><button className="btn secondary" onClick={()=>setService(!service)}>{service ? "✓ Added" : "Add to Cart"}</button></section>
      <section className="cart-confidence"><span><Icon name="shield"/><b>Secure Payments</b><small>100% safe & encrypted</small></span><span><Icon name="badge"/><b>Trusted by 10,000+</b><small>4.6/5 customer rating</small></span><span><Icon name="tech"/><b>Need Help?</b><small>WhatsApp: +971 50 123 4567</small></span></section>
    </div><aside className="order-summary"><h2>Order Summary</h2><p><span>Subtotal ({items.length} items)</span><b>AED {subtotal}.00</b></p><p><span>Delivery Fee</span><b>AED {delivery}.00</b></p>{discount>0&&<p className="discount-row"><span>Promo discount</span><b>− AED {discount}.00</b></p>}<div className="promo"><label htmlFor="promo">Promo Code</label><div><input id="promo" value={promo} onChange={e=>setPromo(e.target.value)} placeholder="Enter promo code"/><button onClick={()=>setDiscount(promo.trim().toUpperCase()==="SOUQ10"?10:0)}>Apply</button></div><small>Try SOUQ10 for AED 10 off</small></div><div className="summary-total"><span>Total <small>(Incl. VAT)</small></span><b>AED {total}.00</b></div><Link className={`btn primary checkout-link ${!items.length ? "disabled" : ""}`} href={items.length ? "/checkout/" : "#"}><Icon name="shield" size={19}/> Proceed to Checkout</Link><small className="secure-note">♢ Secure checkout. Your data is protected.</small><div className="summary-trust"><span><Icon name="truck"/>Same Day<small>Across UAE</small></span><span><Icon name="badge"/>Genuine Parts<small>100% Original</small></span><span><Icon name="shield"/>Easy Returns<small>7-Day Policy</small></span></div></aside></div>
  </main>;
}
