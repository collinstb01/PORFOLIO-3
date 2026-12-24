import { skills } from "../site";

const About = () => (
  <section className="mt-24 grid gap-6 lg:mt-36 lg:grid-cols-[1fr_2fr]">
    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
      What I work with
    </h2>
    <div>
      <dl>
        {skills.map((group) => (
          <div
            key={group.name}
            className="grid gap-1 border-t border-line py-4 sm:grid-cols-[11rem_1fr] sm:gap-6"
          >
            <dt className="text-soft">{group.name}</dt>
            <dd className="text-lg font-medium">{group.items}</dd>
          </div>
        ))}
      </dl>
      <blockquote className="mt-8 text-2xl font-medium leading-snug tracking-tight text-brand text-balance">
        “My goal? To be so skilled and resourceful that I'm hard to ignore.”
      </blockquote>
    </div>
  </section>
);

export default About;
