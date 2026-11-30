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
    <footer className="mt-28 border-t border-line bg-white/60">
      <div className="mx-auto grid w-full max-w-[1400px] gap-12 px-5 py-16 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-xs">
          <Link href="/" className="flex items-baseline">
            <span className="text-[18px] font-semibold tracking-[-0.05em] text-ink">
              modalab<span className="text-accent">.</span>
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
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-2 px-5 py-6 text-[12px] text-ash sm:flex-row sm:items-center sm:justify-between sm:px-8">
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
      <h3 className="text-[13px] font-semibold text-ink">{title}</h3>
      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="link-underline text-sm text-ash transition-colors hover:text-accent"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
