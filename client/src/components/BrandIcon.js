const iconPaths = {
  facebook: (
    <>
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <path
        d="M13.4 21v-7h2.35l.35-2.72H13.4V9.54c0-.79.22-1.33 1.36-1.33h1.45V5.78c-.25-.03-1.11-.11-2.12-.11-2.1 0-3.54 1.28-3.54 3.63v1.98H8.18V14h2.37v7h2.85Z"
        fill="white"
      />
    </>
  ),
  instagram: (
    <>
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="17.5" cy="6.8" r="1.2" fill="currentColor" />
    </>
  ),
  messenger: (
    <>
      <path
        d="M12 2.5c-5.52 0-10 4.1-10 9.15 0 2.88 1.47 5.45 3.77 7.12v3.73l3.54-1.94c.86.24 1.76.37 2.69.37 5.52 0 10-4.1 10-9.15S17.52 2.5 12 2.5Z"
        fill="currentColor"
      />
      <path
        d="m6.5 14.3 4.1-4.35 2.55 2.05 4.35-2.05-4.1 4.35-2.55-2.05-4.35 2.05Z"
        fill="white"
      />
    </>
  ),
  whatsapp: (
    <>
      <path
        d="M12 2.5a9.4 9.4 0 0 0-8.05 14.25L2.7 21.3l4.68-1.23A9.5 9.5 0 1 0 12 2.5Z"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
      <path
        d="M8.3 7.4c-.25-.55-.52-.56-.76-.57h-.65c-.22 0-.58.08-.88.4-.3.33-1.15 1.12-1.15 2.73s1.18 3.17 1.34 3.39c.16.22 2.28 3.65 5.63 4.97 2.78 1.09 3.35.87 3.95.81.61-.05 1.95-.8 2.22-1.57.28-.77.28-1.43.19-1.57-.08-.14-.3-.22-.63-.39-.33-.16-1.95-.96-2.25-1.07-.3-.11-.52-.16-.74.17-.22.33-.85 1.07-1.04 1.29-.19.22-.38.25-.71.08-.33-.16-1.38-.51-2.63-1.62-.97-.86-1.62-1.92-1.81-2.25-.19-.33-.02-.51.14-.67.15-.15.33-.39.5-.58.16-.19.22-.33.33-.55.11-.22.06-.41-.03-.58-.08-.16-.72-1.79-1.02-2.44Z"
        fill="currentColor"
      />
    </>
  ),
};

export default function BrandIcon({ name, className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      {iconPaths[name]}
    </svg>
  );
}
