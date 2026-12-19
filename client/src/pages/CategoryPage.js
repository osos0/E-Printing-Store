import { Link } from "react-router-dom";

export default function CategoryPage({ title, description, image, variant }) {
  return (
    <main className={`category-page category-page--${variant}`}>
      <section className="category-page__hero" aria-labelledby="category-page-title">
        <div className="category-page__content">
          <p className="category-page__eyebrow">Shop by category</p>
          <h1 id="category-page-title" className="category-page__title">
            {title}
          </h1>
          <p className="category-page__description">{description}</p>
          <Link className="category-page__back-link" to="/">
            Back to home
          </Link>
        </div>
        <div className="category-page__image">
          <img src={image} alt="" />
        </div>
      </section>
    </main>
  );
}
