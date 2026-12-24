import { email, socials } from "../site";

const Footer = () => (
  <footer className="mt-20 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-line py-8 text-soft">
    <p>© {new Date().getFullYear()} Collins Eguasa</p>
    <nav aria-label="Social profiles" className="flex flex-wrap gap-x-6">
      {[
        ["GitHub", socials.github],
        ["LinkedIn", socials.linkedin],
        ["Twitter", socials.twitter],
        ["Mail", `mailto:${email}`],
      ].map(([label, href]) => (
        <a key={label} href={href} className="py-2 hover:text-ink">
          {label}
        </a>
      ))}
    </nav>
  </footer>
);

export default Footer;
