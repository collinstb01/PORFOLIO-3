import {
  bookingUrl,
  course,
  email,
  strategyProjects,
  withSource,
} from "../site";
import LinkButton from "./LinkButton";

const WorkWithMe = () => (
  <>
    {strategyProjects.length > 0 && (
      <section className="mt-24 lg:mt-36">
        <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
          Commercial strategy projects
        </h2>
        <div className="mt-8">
          {strategyProjects.map((project) => (
            <article key={project.title} className="border-t border-line py-6">
              <h3 className="text-xl font-bold">{project.title}</h3>
              <p className="mt-2 max-w-2xl text-soft">{project.summary}</p>
              {project.outcome && (
                <p className="mt-2 max-w-2xl font-semibold">{project.outcome}</p>
              )}
              {project.href && (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener"
                  className="mt-3 inline-block font-semibold text-brand hover:underline"
                >
                  Read more
                </a>
              )}
            </article>
          ))}
        </div>
      </section>
    )}

    <section
      id="contact"
      className="mt-24 grid gap-12 rounded-2xl bg-brand p-6 text-white sm:p-10 lg:mt-36 lg:grid-cols-2 lg:gap-20 lg:p-16"
    >
      <div>
        <h2 className="text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-balance sm:text-5xl">
          Want to grow your business? Let's talk.
        </h2>
        <div className="mt-8">
          {bookingUrl ? (
            <LinkButton href={bookingUrl} look="light">
              Book a call
            </LinkButton>
          ) : (
            <LinkButton href={`mailto:${email}`} look="light">
              Email me
            </LinkButton>
          )}
        </div>
      </div>
      <div className="border-t border-white/30 pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
        <p className="font-semibold text-[#d9d3ff]">
          {course.intro}
        </p>
        <h3 className="mt-2 text-2xl font-bold tracking-tight text-balance">
          {course.title}
        </h3>
        <p className="mt-3 max-w-sm text-lg">{course.description}</p>
        <p className="mt-4 font-semibold">{course.topics.join(", ")}</p>
        <p className="mt-1 text-[#d9d3ff]">{course.status}</p>
        {course.signupUrl && (
          <div className="mt-6">
            <LinkButton
              href={withSource(course.signupUrl, "portfolio")}
              look="light"
            >
              Join the list
            </LinkButton>
          </div>
        )}
      </div>
    </section>
  </>
);

export default WorkWithMe;
