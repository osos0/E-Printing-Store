import BrandIcon from "./BrandIcon";

const socialNetworks = [
  { name: "Facebook", icon: "facebook" },
  { name: "Instagram", icon: "instagram" },
  { name: "Messenger", icon: "messenger" },
  { name: "WhatsApp", icon: "whatsapp" },
];

export default function SocialBar() {
  return (
    <div className="social-bar">
      <nav className="social-bar__links" aria-label="Social media">
        {socialNetworks.map(({ name, icon }) => (
          <span
            className={`social-bar__icon social-bar__icon--${icon}`}
            key={name}
            role="img"
            aria-label={name}
            title={name}
          >
            <BrandIcon name={icon} />
          </span>
        ))}
      </nav>
    </div>
  );
}
