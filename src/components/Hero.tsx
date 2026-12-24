import { bookingUrl, email, roles, socials } from "../site";
import LinkButton from "./LinkButton";

const Hero = () => (
  <section className="grid items-end gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
    <div className="order-2 lg:order-1 lg:pb-4">
      <ul className="mb-5 flex flex-col font-semibold text-brand sm:flex-row sm:flex-wrap sm:gap-x-6">
        {roles.map((role) => (
          <li key={role}>{role}</li>
        ))}
      </ul>
      <h1 className="text-[2.6rem] font-bold leading-[1.04] tracking-[-0.035em] text-balance sm:text-6xl lg:text-7xl">
        I build products and take them to market.
      </h1>
      <p className="mt-6 max-w-xl text-lg text-soft sm:text-xl">
        I'm Collins, a software engineer and founder of Presency. I build
        technology, develop marketing and sales strategies, and work with
        businesses to acquire customers and grow.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        {bookingUrl ? (
          <LinkButton href={bookingUrl}>Book a call</LinkButton>
        ) : (
          <LinkButton href={`mailto:${email}`}>Email me</LinkButton>
        )}
        <LinkButton href={socials.resume} look="outline">
          See my resume
        </LinkButton>
      </div>
    </div>
    <img
      src="/me.webp"
      alt="Collins Eguasa"
      width={1100}
      height={1100}
      fetchPriority="high"
      className="order-1 aspect-square w-full rounded-2xl object-cover object-[50%_30%] lg:order-2 lg:aspect-[4/5]"
    />
  </section>
);

export default Hero;
