import Link from "next/link";

const SHOP = [
  { href: "/products", label: "All pieces" },
  { href: "/gender/women", label: "Women" },
  { href: "/gender/men", label: "Men" },
  { href: "/gender/kid", label: "Kids" },
];

const ACCOUNT = [
  { href: "/profile", label: "Profile" },
  { href: "/orders", label: "Orders" },
  { href: "/cart", label: "Shopping bag" },
  { href: "/auth/login", label: "Sign in" },
];

const STUDIO = [
  { href: "mailto:studio@modalab.com", label: "Contact" },
  { href: "mailto:care@modalab.com", label: "Client care" },
  { href: "/products", label: "Lookbook" },
];

export const Footer = () => {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid w-full max-w-[1400px] gap-12 px-5 py-16 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-xs">
          <Link href="/" className="flex items-baseline gap-1.5">
            <span className="text-sm font-semibold uppercase tracking-[0.42em] text-ink">
              Moda
            </span>
            <span className="text-sm font-semibold uppercase tracking-[0.42em] text-bronze">
              Lab
            </span>
          </Link>

          <p className="mt-5 text-sm leading-relaxed text-ash">
            Modern essentials, engineered. Designed in small batches from
            honest fibres, and built to stay in your wardrobe for years.
          </p>
        </div>

        <FooterColumn title="Shop" links={SHOP} />
        <FooterColumn title="Account" links={ACCOUNT} />
        <FooterColumn title="Studio" links={STUDIO} />
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-2 px-5 py-6 text-[9px] uppercase tracking-[0.24em] text-ash sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>© {new Date().getFullYear()} ModaLab. All rights reserved.</span>
          <span className="flex gap-6">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Shipping &amp; returns</span>
          </span>
        </div>
      </div>
    </footer>
  );
};

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h3 className="text-[9px] font-medium uppercase tracking-[0.3em] text-ash">
        {title}
      </h3>
      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="link-underline text-sm text-ink/80 transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
