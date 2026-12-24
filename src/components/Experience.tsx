const Experience = () => {
  const experiences = [
    {
      title: "Founder",
      company: "Presency",
      type: "",
      period: "Present",
      location: "Nigeria",
      description:
        "Building Presency and Presency Schools. I lead the product and engineering, and run Presency's marketing and sales: positioning, pricing, ads and content, merchant onboarding and follow-up, and helping shop owners sell more.",
    },
    {
      title: "Senior Full-Stack / Backend Engineer",
      company: "Mr Tob",
      type: "Full-time",
      period: "October 2025 - Present",
      location: "Port Harcourt City, Nigeria",
      description:
        "Led the backend architecture for a scalable utility fintech platform, delivering secure APIs for web and mobile applications. Owned backend system design, database modeling, and core business logic for wallets, transactions, utilities, and rewards. Integrated payment providers and built a comprehensive admin system for operations, reporting, and monitoring.",
    },
    {
      title: "Lead Backend Engineer",
      company: "Mr Paul",
      type: "Remote",
      period: "February 2024 - Present",
      location: "United States",
      description:
        "Designed and maintained scalable backend systems powering production web and mobile applications. Built and optimized APIs, managed databases, and improved server performance and reliability. Implemented secure data flows, validation, and error handling for high-traffic systems while collaborating with frontend and product teams.",
    },
    {
      title: "Frontend and Web3 Developer",
      company: "Mr Jack",
      type: "Contract",
      period: "November 2024 - September 2025",
      location: "United States",
      description:
        "Led frontend development for a Web3 decentralized application enabling users to view NFTs across multiple blockchains. Implemented wallet integrations and blockchain interactions for seamless user experiences. Built responsive, user-friendly interfaces using modern frontend technologies.",
    },
    {
      title: "Full Stack Web And Mobile Developer",
      company: "Sarutech",
      type: "Full-time",
      period: "January 2022 - January 2023",
      location: "Benin City, Nigeria",
      description:
        "Built and maintained complex web and mobile applications across multiple client projects. Contributed to both backend and frontend development, delivering production-ready solutions. Mentored and trained 50+ students and supported junior developers to drive team growth and technical best practices.",
    },
  ];

  return (
    <section id="experience" className="mt-24 lg:mt-36">
      <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
        Experience
      </h2>
      <div className="mt-8 lg:mt-12">
        {experiences.map((exp) => (
          <article
            key={exp.title}
            className="grid gap-3 border-t border-line py-6 lg:grid-cols-[1fr_2fr] lg:gap-6 lg:py-8"
          >
            <div className="text-soft">
              <p>{exp.period}</p>
              <p>
                {[exp.type, exp.location].filter(Boolean).join(", ")}
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold tracking-tight">{exp.title}</h3>
              <p className="font-medium">{exp.company}</p>
              <p className="mt-2 max-w-2xl text-soft">{exp.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Experience;
