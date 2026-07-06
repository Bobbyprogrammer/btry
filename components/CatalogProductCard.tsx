import Icon from "./Icon";

export default function CatalogProductCard({ title, price, type = "battery", href = "/product/dell-latitude-5420/" }: { title: string; price: string; type?: string; href?: string }) {
  return <article className="catalog-card">
    <a className={`catalog-visual ${type}`} href={href} aria-label={`View ${title}`}><Icon name={type} size={76}/></a>
    <div className="stars">★★★★★ <span>(24)</span></div>
    <h3><a href={href}>{title}</a></h3>
    <p className="price">AED {price}</p>
    <div className="catalog-actions"><button className="btn primary"><Icon name="cart" size={17}/> Add to cart</button><a className="mini-wa" href="https://wa.me/971501234567" aria-label={`Ask about ${title}`}>◔</a></div>
  </article>;
}
