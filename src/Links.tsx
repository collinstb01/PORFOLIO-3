import type { ReactNode } from "react";
import {
  areas,
  bookingUrl,
  course,
  email,
  presency,
  roles,
  schools,
  socials,
  withSource,
} from "./site";

/** Share as devtb.xyz/?from=whatsapp, ?from=instagram and so on. */
const from = new URLSearchParams(window.location.search).get("from") ?? "";
const source = /^[a-z0-9_-]{1,40}$/i.test(from) ? from.toLowerCase() : "links";

const strategy = areas[2];

const Tile = ({
  href,
  className,
  children,
  delay,
}: {
  href?: string | null;
  className: string;
  children: ReactNode;
  delay: number;
}) => {
  const shared = `rise group relative block overflow-hidden rounded-3xl p-6 ${className}`;
  const style = { animationDelay: `${delay}ms` };
  return href ? (
    <a
      href={href}
      style={style}
      className={`${shared} transition-transform duration-300 hover:-translate-y-1`}
    >
      {children}
    </a>
  ) : (
    <div style={style} className={shared}>
      {children}
    </div>
  );
};

const Arrow = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={`size-6 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 ${className}`}
  >
    <path d="M7 7h10v10M7 17 17 7" />
  </svg>
);

const stickers = [
  "bg-sun -rotate-3",
  "bg-white rotate-2",
  "bg-[#ffb3d1] -rotate-2",
];

const Links = () => (
  <main className="overflow-hidden">
    <div className="mx-auto grid max-w-6xl gap-4 p-4 sm:p-6 lg:grid-cols-[1.05fr_1.4fr]">
      <section className="rise relative overflow-hidden rounded-3xl bg-[#cfcfd1]">
        <img
          src="/me.webp"
          alt="Collins Eguasa"
          width={1100}
          height={1100}
          fetchPriority="high"
          className="aspect-[5/7] h-full sm:aspect-[4/3] lg:aspect-[4/5] w-full object-cover object-[52%_0%]"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/60 to-transparent p-6 pt-14 text-white">
          <h1 className="text-[2.75rem] font-bold leading-[0.95] tracking-[-0.04em] sm:text-6xl">
            Collins
            <br />
            Eguasa
          </h1>
          <ul className="mt-4 text-lg font-medium">
            {roles.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        <Tile
          href={bookingUrl ?? `mailto:${email}`}
          delay={80}
          className="min-h-52 bg-sun"
        >
          <div className="flex items-start justify-between">
            <h2 className="text-3xl font-bold tracking-tight">
              {bookingUrl ? "Book a call" : "Email me"}
            </h2>
            <Arrow />
          </div>
          <p className="mt-1 text-lg">
            Let's talk about growing your business.
          </p>
          <div
            className="absolute -bottom-3 right-6 grid grid-cols-7 gap-2"
            aria-hidden="true"
          >
            {Array.from({ length: 21 }, (_, day) => (
              <span
                key={day}
                className={`size-5 rounded-md transition-transform duration-300 ${
                  day === 10
                    ? "bg-ink group-hover:scale-150"
                    : "bg-ink/15"
                }`}
              />
            ))}
          </div>
        </Tile>

        <Tile
          href={withSource(course.href, source)}
          delay={160}
          className="min-h-52 bg-brand text-white"
        >
          <div className="flex items-start justify-between">
            <h2>
              <img
                src="/scale-room-logo.svg"
                alt={course.name}
                width={102}
                height={120}
                className="h-40 w-auto origin-top-left transition-transform duration-300 group-hover:scale-105"
              />
            </h2>
            <Arrow />
          </div>
          <p className="mt-5 text-xl font-bold leading-tight tracking-tight">
            {course.title}
          </p>
          <p className="mt-2 text-lg leading-snug">{course.description}</p>
          <ul className="mt-4 flex flex-wrap gap-2 text-ink">
            {course.topics.map((topic, i) => (
              <li
                key={topic}
                className={`rounded-md px-2.5 py-1 font-semibold ${stickers[i % stickers.length]}`}
              >
                {topic}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-medium">
            <span className="rounded-lg bg-white px-4 py-2 font-semibold text-ink">
              Join the tribe
            </span>
            <span className="text-[#d9d3ff]">{course.status}</span>
          </div>
        </Tile>

        <Tile
          href={withSource(presency.href, source)}
          delay={240}
          className="h-72 bg-brand-tint sm:col-span-2 sm:h-64"
        >
          <div className="flex items-start justify-between sm:block sm:max-w-[14rem]">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Presency</h2>
              <p className="mt-1 text-lg">Run your business in one place.</p>
            </div>
            <Arrow className="sm:absolute sm:bottom-6 sm:left-6" />
          </div>
          <img
            src="/presency-till.webp"
            alt=""
            width={1400}
            height={973}
            className="absolute left-28 top-32 w-[26rem] max-w-none rounded-xl shadow-xl transition-transform duration-500 group-hover:-translate-y-2 sm:left-80 sm:top-8 sm:w-[34rem]"
          />
          <img
            src="/presency-store.webp"
            alt=""
            width={480}
            height={1038}
            className="absolute left-6 top-36 w-32 rounded-2xl border-4 border-ink shadow-2xl transition-transform duration-500 group-hover:-translate-y-4 group-hover:-rotate-3 sm:left-60 sm:top-16 sm:w-36"
          />
        </Tile>

        <Tile
          href={withSource(schools.href, source)}
          delay={320}
          className="h-72 bg-school text-white sm:col-span-2 sm:h-64"
        >
          <div className="flex items-start justify-between sm:block sm:max-w-[14rem]">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">
                Presency Schools
              </h2>
              <p className="mt-1 text-lg">Study, teach and run your school.</p>
            </div>
            <Arrow className="sm:absolute sm:bottom-6 sm:left-6" />
          </div>
          <img
            src="/schools-home.webp"
            alt=""
            width={1400}
            height={973}
            className="absolute left-6 top-36 w-[30rem] max-w-none rotate-2 rounded-xl shadow-2xl transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-0 sm:left-72 sm:top-10"
          />
        </Tile>
      </div>
    </div>

    <section
      className="ticker-wrap -mx-4 my-6 -rotate-1 overflow-hidden bg-ink py-4 text-white sm:my-8"
      aria-label={strategy.title}
    >
      <div className="ticker flex w-max text-2xl font-bold tracking-tight sm:text-3xl">
        {[0, 1, 2, 3].map((copy) => (
          <ul key={copy} aria-hidden={copy > 0} className="flex shrink-0">
            {strategy.includes.map((item, i) => (
              <li key={item} className="flex items-center">
                <span
                  className={`mx-6 size-3 rotate-45 ${i % 2 ? "bg-[#ffb3d1]" : "bg-sun"}`}
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>

    <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-6 pb-8 text-soft">
      <a
        href="/portfolio/"
        className="py-2 underline decoration-line decoration-2 underline-offset-4 hover:text-ink hover:decoration-ink"
      >
        See my full portfolio
      </a>
      <nav aria-label="Social profiles" className="flex flex-wrap gap-x-6">
        {[
          ["LinkedIn", socials.linkedin],
          ["Twitter", socials.twitter],
          ["GitHub", socials.github],
          ["Mail", `mailto:${email}`],
        ].map(([label, href]) => (
          <a key={label} href={href} className="py-2 hover:text-ink">
            {label}
          </a>
        ))}
      </nav>
    </footer>
  </main>
);

export default Links;
