import {
  bookingUrl,
  course,
  email,
  presency,
  schools,
  socials,
  withSource,
} from "./site";
import LinkButton from "./components/LinkButton";

/** Share as /links?from=whatsapp, /links?from=instagram and so on. */
const from = new URLSearchParams(window.location.search).get("from") ?? "";
const source = /^[a-z0-9_-]{1,40}$/i.test(from) ? from.toLowerCase() : "links";

const Row = ({
  href,
  title,
  detail,
  image,
}: {
  href: string;
  title: string;
  detail?: string;
  image?: string;
}) => (
  <a
    href={href}
    className="flex min-h-18 items-center gap-4 border-t border-line py-4 hover:text-brand"
  >
    {image && (
      <img src={image} alt="" className="size-11 rounded-lg object-cover" />
    )}
    <span className="flex-1">
      <span className="block text-lg font-bold tracking-tight">{title}</span>
      {detail && <span className="block text-soft">{detail}</span>}
    </span>
    <span aria-hidden="true">→</span>
  </a>
);

const Links = () => (
  <main className="mx-auto max-w-md px-5 py-6">
    <img
      src="/me.webp"
      alt="Collins Eguasa"
      width={1100}
      height={1100}
      className="aspect-[5/4] w-full rounded-2xl object-cover object-[50%_20%]"
    />
    <h1 className="mt-6 text-4xl font-bold tracking-[-0.03em]">
      Collins Eguasa
    </h1>
    <p className="mt-1 text-lg text-soft">
      Founder of Presency and software engineer
    </p>

    <div className="mt-6 rounded-2xl bg-brand p-5 text-white">
      <p className="text-[#d9d3ff]">My course, {course.status.toLowerCase()}</p>
      <p className="mt-1 text-xl font-bold tracking-tight text-balance">
        {course.title}
      </p>
      {course.signupUrl && (
        <div className="mt-4">
          <LinkButton href={withSource(course.signupUrl, source)} look="light">
            Join the list
          </LinkButton>
        </div>
      )}
    </div>

    <div className="mt-6 border-b border-line">
      {bookingUrl && <Row href={bookingUrl} title="Book a call" detail="30 minutes with me" />}
      <Row
        href={withSource(presency.href, source)}
        title={presency.title}
        detail="Run your business in one place"
        image="/presency-logo.png"
      />
      <Row
        href={withSource(schools.href, source)}
        title={schools.title}
        detail="Study, teach and run your school"
        image="/schools-logo.png"
      />
      <Row
        href="/"
        title="My portfolio"
        detail="Projects and experience"
        image="/me-icon.jpg"
      />
    </div>

    <nav
      aria-label="Social profiles"
      className="mt-4 flex flex-wrap gap-x-6 text-soft"
    >
      {[
        ["LinkedIn", socials.linkedin],
        ["Twitter", socials.twitter],
        ["GitHub", socials.github],
        ["Mail", `mailto:${email}`],
      ].map(([label, href]) => (
        <a key={label} href={href} className="py-3 hover:text-ink">
          {label}
        </a>
      ))}
    </nav>
  </main>
);

export default Links;
