import { Link, useParams } from "react-router-dom";

export default function ProductDetail({ products, title, backLink }) {
  const { gender, typo, id } = useParams();
  const product = products.find(
    (item) =>
      item.gender === gender && item.typo === typo && String(item.id) === id
  );

  if (!product) {
    return (
      <main className="products-page">
        <h1>{title} not found</h1>
        <Link to={backLink}>Back to {title}</Link>
      </main>
    );
  }

  const productName = product.name || product.desc;

  return (
    <main className="products-page">
      <article className="product-detail">
        <div className="product-detail__image">
          <img
            src={product.img}
            alt={product.imageAlt || productName}
          />
        </div>
        <div className="product-detail__info">
          {product.name && product.desc && product.name !== product.desc && (
            <p className="product-detail__description">{product.desc}</p>
          )}
          <h1>{productName}</h1>
          <p className="product-detail__price">${product.price.toFixed(2)}</p>
          <Link to={backLink}>Back to {title}</Link>
        </div>
      </article>
    </main>
  );
}
