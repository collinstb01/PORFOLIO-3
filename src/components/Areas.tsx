import { areas } from "../site";

const Areas = () => (
  <section className="mt-24 lg:mt-36">
    <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">What I do</h2>
    <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-3 lg:gap-12">
      {areas.map((area) => (
        <article key={area.title} className="border-t-2 border-ink pt-5">
          <h3 className="text-2xl font-bold tracking-tight">{area.title}</h3>
          <p className="mt-2 text-lg text-soft">{area.description}</p>
          <ul className="mt-5 space-y-1.5 font-medium">
            {area.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  </section>
);

export default Areas;
