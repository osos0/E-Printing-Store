import {
  Shirt,
  Camera,
  UsersRound,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

const shopLinks = [
  { label: "All Products", href: "/shop" },
  { label: "T-Shirts", href: "/shop/t-shirts" },
  { label: "Mugs", href: "/shop/mugs" },
  { label: "Caps & Hoodies", href: "/shop/accessories" },
  { label: "Girl Bags", href: "/shop/girl-bags" },
  { label: "Collactions", href: "/shop/collaactions" },
];

const helpLinks = [
  { label: "Contact Us", href: "/contact" },
  { label: "FAQs", href: "/faqs" },
  { label: "Shipping & Returns", href: "/shipping-returns" },
  { label: "Track Your Order", href: "/track-order" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__container">
        <div className="site-footer__main">
          <section className="site-footer__brand">
            <a className="site-footer__logo" href="/" aria-label="T-Shirty home">
              <span className="site-footer__logo-icon"><Shirt size={27} /></span>
              <span>T-Shirty</span>
            </a>
            <p className="site-footer__description">
              Wear your vibe. Create something that feels like you.
              Discover your style or customize your own design.
            </p>
            <div className="site-footer__socials" aria-label="Social media">
              <a href="https://www.instagram.com/" aria-label="Instagram"><Camera size={19} /></a>
              <a href="https://www.facebook.com/" aria-label="Facebook"><UsersRound size={19} /></a>
              <a href="https://www.whatsapp.com/" aria-label="WhatsApp"><MessageCircle size={19} /></a>
            </div>
          </section>

          <section className="site-footer__column">
            <h2>Explore</h2>
            <ul>
              {shopLinks.map((link) => (
                <li key={link.label}><a href={link.href}>{link.label}</a></li>
              ))}
            </ul>
          </section>

          <section className="site-footer__column">
            <h2>Customer Care</h2>
            <ul>
              {helpLinks.map((link) => (
                <li key={link.label}><a href={link.href}>{link.label}</a></li>
              ))}
            </ul>
          </section>

          <section className="site-footer__newsletter">
            <h2>Stay in the loop!</h2>
            <p>Get updates about new drops, special offers, and fresh ideas.</p>
            <form className="site-footer__form" onSubmit={(event) => event.preventDefault()}>
              <label className="sr-only" htmlFor="footer-email">Email address</label>
              <input
                id="footer-email"
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
              />
              <button type="submit" aria-label="Subscribe"><ArrowUpRight size={20} /></button>
            </form>
            <span className="site-footer__note">No spam. Just good vibes.</span>
          </section>
        </div>

        <div className="site-footer__bottom">
          <p>© {year} T-Shirty. All rights reserved.</p>
          <div className="site-footer__legal">
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/terms">Terms &amp; Conditions</a>
          </div>
          <p className="site-footer__made">Made for your vibe <span>♥</span></p>
        </div>
      </div>
    </footer>
  );
}
