import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { AutomationMap } from "@/components/automation-map";
import { ArrowRightIcon } from "@/components/icons";
import { Hero } from "@/components/hero";
import { JsonLd } from "@/components/json-ld";
import { pillars, topology } from "@/content/infra";
import { formatNoteDate, sortedNotes } from "@/content/notes";
import { now } from "@/content/now";
import { DevelopmentCard, ProductionCard } from "@/components/project-card";
import { getDictionary } from "@/content/dictionaries";
import { otherProjects, productionProjects } from "@/content/projects";
import { site } from "@/content/site";
import { roles, education, yearsOfExperience } from "@/content/experience";
import { stack, languages } from "@/content/stack";
import { isLocale, type Locale } from "@/lib/i18n";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const locale = lang as Locale;
  const dict = getDictionary(locale);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: site.name,
          jobTitle: site.role[locale],
          description: site.tagline[locale],
          url: `${site.url}/${locale}`,
          email: `mailto:${site.email}`,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Rosario",
            addressRegion: "Santa Fe",
            addressCountry: "AR",
          },
          knowsAbout: [
            "Python",
            "Django",
            "PostgreSQL",
            "Docker",
            "TypeScript",
            "React",
            "Odoo",
            "AI agents",
            "Model Context Protocol",
          ],
          sameAs: [site.github, site.linkedin],
        }}
      />

      <Hero lang={locale} dict={dict} />

      {/* ---------------- Sobre mí ---------------- */}
      {/*
        Abre con lo que hago hoy —automatizar procesos con agentes de IA—, el
        mapa y el día a día, y cierra con cómo eso le sirve a otra empresa.
        La trayectoria acompaña al costado, como respaldo.
      */}
      <Section id="sobre-mi" title={dict.about.title}>
        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-accent-dim bg-accent-bg px-3 py-1 font-mono text-xs text-accent">
              <span
                className="size-1.5 rounded-full bg-accent motion-safe:animate-pulse"
                aria-hidden
              />
              {dict.about.nowBadge}
            </p>
            <p className="mt-6 text-2xl font-medium leading-snug tracking-[-0.015em] text-ink">
              {now.lede[locale]}
            </p>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-2">
              <p>{now.intro[locale]}</p>
              <p>{now.how[locale]}</p>
            </div>
          </div>

          <div className="grid content-start gap-6">
            <div>
              <p className="label mb-3">{dict.about.careerLabel}</p>
              <dl className="grid gap-px overflow-hidden rounded-lg border border-line bg-line">
                <Stat value={`${yearsOfExperience()}+`} label={dict.about.yearsLabel} />
                <Stat value={String(productionProjects.length)} label={dict.about.appsLabel} />
                <Stat value="1" label={dict.about.serverLabel} />
              </dl>
            </div>
            <div className="rounded-lg border border-line bg-surface/50 p-5">
              <p className="label mb-2">{dict.about.languagesLabel}</p>
              <div className="space-y-1.5">
                {languages.map((l) => (
                  <p key={l.name.es} className="text-sm text-ink-2">
                    <span className="text-ink">{l.name[locale]}</span>
                    {" — "}
                    {l.level[locale]}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14">
          <AutomationMap lang={locale} />
        </div>

        {/* ---------- día a día ---------- */}
        <h3 className="mb-6 mt-16 font-mono text-sm uppercase tracking-[0.14em] text-ink-3">
          {now.dayTitle[locale]}
        </h3>
        <ol className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {now.day.map((step, i) => (
            <li key={step.title.es} className="relative border-t border-line pt-5">
              <span
                className="absolute -top-px left-0 h-px w-12 bg-accent"
                aria-hidden
              />
              <span className="font-mono text-xs tabular-nums text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h4 className="mt-1.5 font-semibold tracking-tight text-ink">
                {step.title[locale]}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">
                {step.body[locale]}
              </p>
            </li>
          ))}
        </ol>

        {/* ---------- procesos ---------- */}
        <h3 className="mb-5 mt-16 font-mono text-sm uppercase tracking-[0.14em] text-ink-3">
          {now.buildsTitle[locale]}
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {now.builds.map((build, i) => (
            <article
              key={build.id}
              className="group relative overflow-hidden rounded-xl border border-line bg-surface/40 p-5 transition-colors hover:border-accent-dim"
            >
              <span
                className="absolute right-4 top-4 font-mono text-xs tabular-nums text-ink-3 transition-colors group-hover:text-accent"
                aria-hidden
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="label text-accent-dim">{build.area[locale]}</p>
              <h4 className="mt-2 pr-8 font-semibold tracking-tight text-ink">
                {build.title[locale]}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">
                {build.body[locale]}
              </p>
            </article>
          ))}
        </div>

        {/* ---------- cómo puedo aportar ---------- */}
        <div className="relative mt-16 overflow-hidden rounded-2xl border border-accent-dim bg-surface p-6 sm:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full opacity-[0.14] blur-3xl"
            style={{
              background: "radial-gradient(circle, var(--color-accent) 0%, transparent 70%)",
            }}
          />
          <div className="relative">
            <h3 className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
              {now.offerTitle[locale]}
            </h3>
            <p className="mt-2 max-w-2xl text-ink-2">{now.offerLede[locale]}</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {now.offer.map((item) => (
                <div
                  key={item.title.es}
                  className="rounded-xl border border-line bg-bg/50 p-5"
                >
                  <h4 className="flex items-start gap-2.5 font-semibold tracking-tight text-ink">
                    <span className="mt-0.5 text-accent" aria-hidden>
                      ✓
                    </span>
                    {item.title[locale]}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-2">
                    {item.body[locale]}
                  </p>
                </div>
              ))}

              <a
                href={`/${locale}#contacto`}
                className="group flex flex-col justify-between rounded-xl border border-accent bg-accent-bg p-5 transition-colors hover:bg-accent"
              >
                <span className="label text-accent transition-colors group-hover:text-bg">
                  {site.email}
                </span>
                <span className="mt-6 flex items-center justify-between text-2xl font-semibold tracking-tight text-ink transition-colors group-hover:text-bg">
                  {now.offerCta[locale]}
                  <span
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden
                  >
                    →
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-line pt-8">
          <p className="max-w-3xl leading-relaxed text-ink-2">{dict.about.background}</p>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {now.stack.map((tech) => (
              <li
                key={tech}
                className="rounded border border-line px-2 py-0.5 font-mono text-2xs text-ink-3"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ---------------- Proyectos ---------------- */}
      <Section id="proyectos" title={dict.projects.title}>
        <div className="mb-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h3 className="font-mono text-sm uppercase tracking-[0.14em] text-ok">
            {dict.projects.productionTitle}
          </h3>
          <p className="text-sm text-ink-3">{dict.projects.productionNote}</p>
        </div>

        <div className="grid gap-6">
          {productionProjects.map((project) => (
            <ProductionCard
              key={project.slug}
              project={project}
              lang={locale}
              dict={dict}
            />
          ))}
        </div>

        <h3 className="mb-6 mt-14 font-mono text-sm uppercase tracking-[0.14em] text-ink-3">
          {dict.projects.otherTitle}
        </h3>
        <div className="grid gap-6 sm:grid-cols-2">
          {otherProjects.map((project) => (
            <DevelopmentCard
              key={project.slug}
              project={project}
              lang={locale}
              dict={dict}
            />
          ))}
        </div>
      </Section>

      {/* ---------------- Infraestructura ---------------- */}
      <Section id="infraestructura" title={dict.infra.title} lede={dict.infra.lede}>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <ArchitectureDiagram architecture={topology} lang={locale} />

          <div className="grid gap-4">
            {pillars.map((pillar) => (
              <div
                key={pillar.id}
                className="rounded-lg border border-line bg-surface/40 p-5"
              >
                <h3 className="label mb-2">{pillar.title[locale]}</h3>
                <p className="text-sm leading-relaxed text-ink-2">
                  {pillar.summary[locale]}
                </p>
              </div>
            ))}

            <Link
              href={`/${locale}/infraestructura`}
              className="inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent"
            >
              {dict.infra.readMore}
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </Section>

      {/* ---------------- Experiencia ---------------- */}
      <Section id="experiencia" title={dict.experience.title}>
        <ol className="relative grid gap-8 border-l border-line pl-6 sm:pl-8">
          {roles.map((role) => (
            <li key={role.id} className="relative">
              <span
                className="absolute -left-[1.6875rem] top-2 size-2 rounded-full bg-line-strong sm:-left-[2.1875rem]"
                aria-hidden
              />
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-lg font-semibold tracking-tight">
                  {role.company[locale]}
                </h3>
                {role.companyNote && (
                  <span className="font-mono text-xs text-ink-3">
                    {role.companyNote[locale]}
                  </span>
                )}
                <span className="ml-auto font-mono text-xs tabular-nums text-ink-3">
                  {role.startLabel[locale]} — {role.endLabel[locale]}
                </span>
              </div>

              <p className="mt-1 font-mono text-sm text-accent">
                {role.title[locale]}
              </p>

              <p className="mt-3 max-w-prose leading-relaxed text-ink-2">
                {role.headline[locale]}
              </p>

              <details className="group mt-3">
                <summary className="cursor-pointer list-none font-mono text-xs uppercase tracking-widest text-ink-3 transition-colors hover:text-accent">
                  <span className="group-open:hidden">
                    {dict.experience.expand} +
                  </span>
                  <span className="hidden group-open:inline">
                    {dict.experience.collapse} −
                  </span>
                </summary>
                <ul className="mt-3 grid gap-2 border-l border-line pl-4 text-sm leading-relaxed text-ink-2">
                  {role.details[locale].map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </details>

              <ul className="mt-4 flex flex-wrap gap-1.5">
                {role.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded border border-line px-2 py-0.5 font-mono text-2xs text-ink-3"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="mt-12 rounded-lg border border-line bg-surface/40 p-6">
          <p className="label mb-3">{dict.experience.educationTitle}</p>
          <div className="flex flex-wrap items-baseline gap-x-3">
            <h3 className="font-semibold">{education.institution}</h3>
            <span className="ml-auto font-mono text-xs tabular-nums text-ink-3">
              {education.startLabel[locale]} — {education.endLabel[locale]}
            </span>
          </div>
          <p className="mt-1 font-mono text-sm text-accent">
            {education.degree[locale]}
          </p>
          <p className="mt-2 text-sm text-ink-2">{education.detail[locale]}</p>
        </div>
      </Section>

      {/* ---------------- Stack ---------------- */}
      <Section id="stack" title={dict.stack.title} lede={dict.stack.lede}>
        <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2">
          {stack.map((group) => (
            <div key={group.id} className="bg-bg p-6">
              <h3 className="label mb-4">{group.title[locale]}</h3>
              <ul className="grid gap-3">
                {group.items.map((tech) => (
                  <li key={tech.name} className="grid gap-0.5">
                    <span
                      className={`font-mono text-sm ${
                        tech.core ? "text-accent" : "text-ink"
                      }`}
                    >
                      {tech.name}
                    </span>
                    <span className="text-xs leading-relaxed text-ink-3">
                      {tech.evidence[locale]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* ---------------- Notas ---------------- */}
      <Section id="notas" title={dict.notes.title} lede={dict.notes.lede}>
        <ul className="grid gap-4">
          {sortedNotes.slice(0, 3).map((note) => (
            <li key={note.slug}>
              <Link
                href={`/${locale}/notas/${note.slug}`}
                className="group flex flex-col gap-2 rounded-lg border border-line bg-surface/40 p-5 transition-colors hover:border-accent sm:flex-row sm:items-baseline sm:gap-6"
              >
                <time
                  dateTime={note.date}
                  className="shrink-0 font-mono text-xs text-ink-3 sm:w-28"
                >
                  {formatNoteDate(note.date, locale)}
                </time>
                <div>
                  <h3 className="font-medium transition-colors group-hover:text-accent">
                    {note.title[locale]}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-3">
                    {note.summary[locale]}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* ---------------- Contacto ---------------- */}
      <Section id="contacto" title={dict.contact.title}>
        <p className="max-w-2xl text-lg leading-relaxed text-ink-2">
          {site.contactLede[locale]}
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <ContactLink href={`mailto:${site.email}`} label={dict.contact.emailLabel} value={site.email} />
          <ContactLink href={site.linkedin} label={dict.contact.linkedinLabel} value="/felipegarciasuez" external />
          <ContactLink href={site.github} label={dict.contact.githubLabel} value={`@${site.githubUser}`} external />
          <ContactLink href={site.cvPath} label={dict.contact.cvLabel} value="PDF" download />
        </div>
      </Section>
    </>
  );
}

/* ---------------- primitivas de layout ---------------- */

function Section({
  id,
  title,
  lede,
  children,
}: {
  id: string;
  title: string;
  lede?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-(--spacing-section) sm:px-8">
      {/*
        El id y el scroll-mt van en este div, no en la section: la section
        tiene mucho padding-top propio (--spacing-section, hasta 144px), y
        si el ancla apunta ahí, un clic en "Proyectos" aterriza en una
        pantalla casi vacía antes de que aparezca el título. Apuntando acá
        el salto llega directo al encabezado.
      */}
      <div id={id} className="mb-10 scroll-mt-24 border-b border-line pb-5">
        <h2 className="text-3xl font-semibold tracking-[-0.03em]">{title}</h2>
        {lede && <p className="mt-2 max-w-2xl text-ink-2">{lede}</p>}
      </div>
      {children}
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="bg-surface/50 p-5">
      <dd className="font-mono text-3xl font-semibold tabular-nums text-accent">
        {value}
      </dd>
      <dt className="mt-1 text-sm leading-snug text-ink-3">{label}</dt>
    </div>
  );
}

function ContactLink({
  href,
  label,
  value,
  external,
  download,
}: {
  href: string;
  label: string;
  value: string;
  external?: boolean;
  download?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      {...(download ? { download: true } : {})}
      className="group flex flex-col gap-1 rounded-lg border border-line bg-surface/40 p-5 transition-colors hover:border-accent"
    >
      <span className="label transition-colors group-hover:text-accent">
        {label}
      </span>
      <span className="truncate font-mono text-sm text-ink">{value}</span>
    </a>
  );
}
