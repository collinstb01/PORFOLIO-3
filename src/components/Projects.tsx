type Project = {
  title: string;
  description: string;
  href?: string;
  links?: { label: string; href: string }[];
};

const Projects = () => {
  const projects: Project[] = [
    {
      title: "Refactor AI",
      description:
        "AI-powered code analysis and architecture audit platform. Analyzes GitHub repositories using large language models to generate automated architectural audits, actionable refactor suggestions, and project health metrics.",
      href: "https://refactorai.devtb.xyz/",
    },
    {
      title: "Billp",
      description:
        "Utility Platform with Secure Transactions & Reward System. Designed and implemented the backend architecture using Laravel for wallets, transactions, utilities, rewards, and promotions with a robust admin system and secure third-party integrations.",
    },
    {
      title: "Ovation",
      description:
        "Web3 Social & NFT Platform. Designed and built responsive web interfaces with seamless Web3 integrations. Implemented wallet connectivity, NFT display, and blockchain interactions to ensure reliable user flows.",
      href: "https://www.ovation.network/",
    },
    /*
    {
      title: "Fxnction Event App",
      description:
        "End-to-end real-time event system owning both backend and frontend architecture. Built backend services for event creation and RSVP management, alongside a responsive frontend for sending live notifications.",
    },
    */
    {
      title: "Ellaset",
      description:
        "Mobile crypto wallet application with core functionality similar to MetaMask. Developed wallet generation, secure seed phrase management, crypto transfers, transaction broadcasting, and in-app swaps.",
      href: "https://github.com/collinstb01/Crypto-Wallet",
    },
    /*
    {
      title: "HIDDENFACTBOOKS",
      description:
        "Educational App developed for Otumudia Publishers Ltd., serving as the digital platform for Hidden Facts books. Provides offline access to school curricula, past exam questions (WAEC, NECO, NABTEB, UTME), and self-learning resources.",
      links: [
        {
          label: "Website",
          href: "https://hiddenfactsbooks.com/",
        },
        {
          label: "Android",
          href: "https://play.google.com/store/apps/details?id=com.jayden2322.hiddenfact",
        },
        {
          label: "iOS",
          href: "https://apps.apple.com/ng/app/hiddenfact/id6751276230",
        },
      ],
    },
    */
  ];

  return (
    <section className="mt-24 lg:mt-36">
      <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
        Other projects
      </h2>
      <div className="mt-8 grid gap-x-14 sm:grid-cols-2 lg:mt-12">
        {projects.map((project) => {
          const links =
            project.links ??
            (project.href
              ? [{ label: "View project", href: project.href }]
              : []);
          return (
            <article
              key={project.title}
              className="border-t border-line py-6 lg:py-8"
            >
              <h3 className="text-xl font-bold tracking-tight">
                {project.title}
              </h3>
              <p className="mt-2 text-soft">{project.description}</p>
              {links.length > 0 && (
                <div className="mt-3 flex gap-5">
                  {links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener"
                      className="py-1 font-semibold text-brand hover:underline"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
