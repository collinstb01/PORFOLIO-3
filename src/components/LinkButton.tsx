import type { ReactNode } from "react";

const styles = {
  dark: "bg-ink text-white hover:bg-brand",
  light: "bg-white text-ink hover:bg-brand-tint",
  outline: "border border-ink/25 hover:border-ink",
};

const LinkButton = ({
  href,
  look = "dark",
  children,
}: {
  href: string;
  look?: keyof typeof styles;
  children: ReactNode;
}) => (
  <a
    href={href}
    target={href.startsWith("http") ? "_blank" : undefined}
    rel="noopener"
    className={`inline-flex min-h-12 items-center rounded-lg px-5 font-semibold transition-colors ${styles[look]}`}
  >
    {children}
  </a>
);

export default LinkButton;
