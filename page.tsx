import { person, projects, services } from "@/lib/content";
import { SectionHeading, ProjectsGrid } from "@/components/blocks";
import { Button, Stat, Tag } from "@/components/ui";

export default function HomePage() {
  const heroHeading = "AI Agents, Automations & MVPs — by Rork";
  const heroSub = person.headline;

  return (
    <>
      <section id="home" className="py-10 sm:py-16">
        <div className="grid items-center gap-6 sm:grid-cols-2">
          <div>
            <h1 className="font-heading text-3xl sm:text-4xl">{heroHeading}</h1>
            <p className="mt-3 text-white/80">{heroSub}</p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Button as="a" href="/contact">Start a project</Button>
              <a className="underline" href="mailto:pavlo@wealthifai.app">pavlo@wealthifai.app</a>
              <Tag>Rork | WealthifAI</Tag>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-2">
              <Stat label="Focus" value="AI · Automation · MVPs" />
              <Stat label="Platforms" value="Web · iOS · Bots" />
              <Stat label="Stack" value="Tailwind · Radix · Next.js" />
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <SectionHeading kicker="Services" title="What I build" sub="From idea to working prototype." />
            <ul className="grid gap-2 text-sm">
              {services.map((s) => (
                <li key={s} className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-lime" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* JSON-LD Person */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: person.name,
          alternateName: person.alias,
          email: person.email_primary,
          url: "https://rork-portfolio.example",
          sameAs: [person.telegram, person.instagram, person.linkedin, person.upwork]
        }) }} />
      </section>

      <section id="projects" className="py-12">
        <SectionHeading kicker="Selected Work" title="Projects" sub="Browse and open case studies." />
        <ProjectsGrid initial={projects} />
      </section>

      <section id="services" className="py-12">
        <SectionHeading
          kicker="Capabilities"
          title="Services"
          sub="AI Agents & RAG · Automations · MVPs · iOS/HealthKit · CRM/Integrations"
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="font-heading">{s}</div>
              <p className="text-sm text-white/70">Engagements include discovery, prototype, and launch support.</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="py-12">
        <SectionHeading title="About" sub={person.alias} />
        <p className="max-w-3xl text-sm text-white/80">{person.bio_short}</p>
      </section>

      <section id="contact" className="py-12">
        <SectionHeading title="Let’s work" sub="Email, Telegram, or the contact form." />
        <div className="flex flex-wrap items-center gap-3">
          <Button as="a" href="/contact">Open contact form</Button>
          <a className="underline" href={person.telegram}>Telegram</a>
          <a className="underline" href={`mailto:${person.email_primary}`}>{person.email_primary}</a>
        </div>
      </section>

      {/* Unused hero option (per spec):
        Heading: "Full-stack Creative Developer crafting intelligent tools"
        Subheading: person.headline
      */}
    </>
  );
}
