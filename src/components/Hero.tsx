import { bookingUrl, email, socials } from "../site";
import LinkButton from "./LinkButton";

const Hero = () => (
  <section className="grid items-end gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
    <div className="order-2 lg:order-1 lg:pb-4">
      <h1 className="text-[2.6rem] font-bold leading-[1.04] tracking-[-0.035em] text-balance sm:text-6xl lg:text-7xl">
        I build products that help small businesses sell more.
      </h1>
      <p className="mt-6 max-w-md text-lg text-soft sm:text-xl">
        I'm Collins, founder of Presency and a software engineer.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        {bookingUrl ? (
          <LinkButton href={bookingUrl}>Book a conversation</LinkButton>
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
