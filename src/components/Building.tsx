import { course, presency, schools, withSource, workingOn } from "../site";
import LinkButton from "./LinkButton";

const Building = () => (
  <section id="work" className="mt-24 lg:mt-36">
    <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
      What I'm building
    </h2>

    <article className="mt-8 grid overflow-hidden rounded-2xl bg-brand-tint lg:mt-12 lg:grid-cols-[1fr_1.6fr]">
      <div className="p-6 sm:p-10 lg:self-center">
        <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
          {presency.title}
        </h3>
        <p className="mt-3 max-w-sm text-lg">{presency.description}</p>
        <div className="mt-6">
          <LinkButton href={withSource(presency.href, "portfolio")}>
            Visit Presency
          </LinkButton>
        </div>
      </div>
      <div className="relative h-72 sm:h-[26rem] lg:h-[33rem]">
        <img
          src="/presency-till.webp"
          alt="Selling in a shop with Presency"
          width={1400}
          height={973}
          loading="lazy"
          className="absolute left-24 top-6 h-full w-auto max-w-none rounded-tl-xl shadow-xl sm:left-44 sm:top-12"
        />
        <img
          src="/presency-store.webp"
          alt="An online store made with Presency"
          width={480}
          height={1038}
          loading="lazy"
          className="absolute -bottom-16 left-6 w-32 rounded-2xl border-4 border-ink shadow-2xl sm:left-6 sm:w-56"
        />
      </div>
    </article>

    <article className="mt-6 grid overflow-hidden rounded-2xl bg-school-tint lg:grid-cols-[1.6fr_1fr]">
      <div className="relative order-2 h-64 overflow-hidden sm:h-96 lg:order-1 lg:h-[28rem]">
        <img
          src="/schools-home.webp"
          alt="The Presency Schools website"
          width={1400}
          height={973}
          loading="lazy"
          className="absolute left-6 top-0 h-full w-[calc(100%-1.5rem)] rounded-t-xl object-cover object-top shadow-xl sm:left-10 sm:w-[calc(100%-2.5rem)] lg:top-12"
        />
      </div>
      <div className="order-1 p-6 sm:p-10 lg:order-2 lg:self-center">
        <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
          {schools.title}
        </h3>
        <p className="mt-3 max-w-sm text-lg">{schools.description}</p>
        <div className="mt-6">
          <LinkButton href={withSource(schools.href, "portfolio")}>
            Visit Schools
          </LinkButton>
        </div>
      </div>
    </article>

    <article className="mt-6 grid overflow-hidden rounded-2xl bg-brand text-white lg:grid-cols-[1fr_1.6fr]">
      <div className="p-6 sm:p-10 lg:self-center">
        <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
          {course.name}
        </h3>
        <p className="mt-3 max-w-sm text-lg">
          {course.title}. {course.status}.
        </p>
        <div className="mt-6">
          <LinkButton href={withSource(course.href, "portfolio")} look="light">
            Visit The Scale Room
          </LinkButton>
        </div>
      </div>
      <div className="flex items-center justify-center p-6 pt-2 sm:p-10">
        <img
          src="/scale-room-logo.svg"
          alt=""
          width={102}
          height={120}
          loading="lazy"
          className="h-64 w-auto sm:h-80"
        />
      </div>
    </article>

    <div className="mt-20 grid gap-6 lg:mt-28 lg:grid-cols-[1fr_2fr]">
      <h2 className="text-2xl font-bold tracking-tight">Working on now</h2>
      <ul className="text-xl tracking-tight sm:text-3xl">
        {workingOn.map((item) => (
          <li key={item} className="border-t border-line py-4 sm:py-5">
            {item}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Building;
