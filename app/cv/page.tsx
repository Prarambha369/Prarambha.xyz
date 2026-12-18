import type { Metadata } from "next";
import Link from "next/link";
import "./cv.css";
import { experience } from "@/data/experience";
import { projects, contributions, githubStats } from "@/data/projects";
import { events } from "@/data/events";
import { ORGS, PERSON, SITE_URL } from "@/lib/seo";

const description =
  "Prarambha Bashyal is an ecosystem founder and open-source builder from Butwal, Nepal: founder of Butwal Hacks, GNOME Nepal maintainer, and founder of NextEra Development. Experience, projects, open-source work, events, skills and links.";

export const metadata: Metadata = {
  title: { absolute: "Prarambha Bashyal — CV" },
  description,
  alternates: { canonical: "/cv" },
  openGraph: {
    title: "Prarambha Bashyal — CV",
    description,
    url: `${SITE_URL}/cv`,
    siteName: "Prarambha.xyz",
    locale: "en_US",
    type: "profile",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prarambha Bashyal — CV",
    description,
    images: ["/twitter-image"],
  },
};

const skills: { category: string; items: string }[] = [
  {
    category: "Languages",
    items: "C++, Python, JavaScript, TypeScript, SQL, Bash",
  },
  {
    category: "Web & systems",
    items: "Next.js, React, Tailwind CSS, Linux System Admin, Git, REST APIs",
  },
  {
    category: "Leadership",
    items: "Ecosystem Building, Hackathon Operations, Community Mentorship",
  },
];

const links: { label: string; href: string; text: string }[] = [
  { label: "Email", href: `mailto:${PERSON.email}`, text: PERSON.email },
  { label: "GitHub", href: "https://github.com/Prarambha369", text: "github.com/Prarambha369" },
  { label: "LinkedIn", href: "https://linkedin.com/in/misterbashyal", text: "linkedin.com/in/misterbashyal" },
  ...ORGS.map((o) => ({
    label: o.name,
    href: o.url,
    text: o.url.replace(/^https?:\/\//, ""),
  })),
  { label: "GNOME Nepal", href: "https://nepal.gnome.org", text: "nepal.gnome.org" },
];

// Strongest first. Stars are GitHub counts as of Dec 2026.
const highlights: {
  name: string;
  href: string;
  repo: string;
  stars: string;
  when: string;
  verb?: string;
  text: React.ReactNode;
}[] = [
  {
    name: "Orca",
    href: "https://github.com/stablyai/orca/pull/20839",
    repo: "stablyai/orca",
    stars: "192k",
    when: "Sep 2026",
    text: (
      <>
        Freebuff agent support, merged with co-author credit in{" "}
        <ExternalLink href="https://github.com/stablyai/orca/pull/23567">#23567</ExternalLink>.
      </>
    ),
  },
  {
    name: "Sunbird",
    href: "https://github.com/sunbird-tools/sunbird/commit/07219e290c1a2762b9c7962891289dc2e24065ef",
    repo: "sunbird-tools/sunbird",
    stars: "1.6k",
    when: "Dec 2026",
    verb: "landed",
    text: "Wrote the ignore-calls plugin for this Discord client mod.",
  },
  {
    name: "Hack Club Dinosaurs",
    href: "https://github.com/hackclub/dinosaurs/pull/1249",
    repo: "hackclub/dinosaurs",
    stars: "1.1k",
    when: "Feb 2025",
    text: "Added dinosaur art to the community gallery.",
  },
  {
    name: "Hack Club DNS",
    href: "https://github.com/hackclub/dns/pull/1804",
    repo: "hackclub/dns",
    stars: "233",
    when: "Jun 2025",
    text: "Set up butwal.hackclub.com for the Hack Club Butwal chapter.",
  },
];

// Already covered by the highlights rows, so the CV leaves them out of the full list.
const isCovered = (repo: string) =>
  repo.startsWith("GNOME-Nepal/") || highlights.some((h) => h.repo === repo);

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = /^https?:\/\//i.test(href);
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}

export default function CvPortfolioPage() {
  return (
    <main className="cv-page">
      <article className="cv">
        <header className="cv-header">
          <nav className="cv-backlinks" aria-label="Site links">
            <Link href="/">prarambha.xyz</Link>
            <span aria-hidden="true">·</span>
            <Link href="/visual-portfolio">Portfolio</Link>
          </nav>
          <h1>Prarambha Bashyal</h1>
          <p className="cv-subtitle">Ecosystem Founder &amp; Open-Source Builder · Butwal, Nepal</p>
          <p className="cv-summary">{PERSON.description}</p>
        </header>

        <section aria-labelledby="cv-details">
          <h2 id="cv-details">Details</h2>
          <table>
            <tbody>
              <tr>
                <th scope="row">Name</th>
                <td>
                  {PERSON.name} (also listed as {PERSON.alternateName.join(", ")})
                </td>
              </tr>
              <tr>
                <th scope="row">Location</th>
                <td>Butwal, Nepal · UTC+5:45</td>
              </tr>
              <tr>
                <th scope="row">Email</th>
                <td>
                  <ExternalLink href={`mailto:${PERSON.email}`}>{PERSON.email}</ExternalLink>
                </td>
              </tr>
              <tr>
                <th scope="row">Profiles</th>
                <td>
                  <ExternalLink href={PERSON.sameAs[0]}>GitHub</ExternalLink>
                  {" · "}
                  <ExternalLink href={PERSON.sameAs[1]}>LinkedIn</ExternalLink>
                </td>
              </tr>
              <tr>
                <th scope="row">Availability</th>
                <td>Open to remote internships, open-source collaboration, and ecosystem partnerships.</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section aria-labelledby="cv-experience">
          <h2 id="cv-experience">Experience &amp; roles</h2>
          <table>
            <thead>
              <tr>
                <th scope="col">Period</th>
                <th scope="col">Role &amp; organisation</th>
              </tr>
            </thead>
            <tbody>
              {experience.map((item) => (
                <tr key={`${item.org}-${item.role}`}>
                  <th scope="row">{item.start === item.end ? item.start : `${item.start} – ${item.end}`}</th>
                  <td>
                    <strong>{item.role}</strong>
                    <br />
                    {item.orgUrl ? <ExternalLink href={item.orgUrl}>{item.org}</ExternalLink> : item.org}
                    <p className="cv-meta">
                      {item.type} · {item.location}
                    </p>
                    <p>{item.description}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section aria-labelledby="cv-projects">
          <h2 id="cv-projects">Projects</h2>
          <table>
            <thead>
              <tr>
                <th scope="col">Year</th>
                <th scope="col">Project</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.id}>
                  <th scope="row">{project.year}</th>
                  <td>
                    <strong>{project.title}</strong>
                    <span className="cv-meta">
                      {" "}
                      · {project.category} · {project.status}
                    </span>
                    <p>{project.description}</p>
                    <p className="cv-meta">Stack: {project.stack.join(", ")}</p>
                    {project.comingSoon ? <p className="cv-meta">{project.comingSoon}</p> : null}
                    <p className="cv-links">
                      {!project.comingSoon && project.liveUrl ? (
                        <ExternalLink href={project.liveUrl}>Live</ExternalLink>
                      ) : null}
                      {project.githubUrl ? (
                        <ExternalLink href={project.githubUrl}>Source</ExternalLink>
                      ) : null}
                      {!project.comingSoon && project.download ? (
                        <ExternalLink href={project.download.url}>{project.download.label}</ExternalLink>
                      ) : null}
                      {project.variants?.map((variant) => (
                        <ExternalLink key={variant.name} href={variant.download.url}>
                          {variant.download.label} ({variant.name})
                        </ExternalLink>
                      ))}
                      {project.reference ? (
                        <ExternalLink href={project.reference.url}>{project.reference.label}</ExternalLink>
                      ) : null}
                    </p>
                    {project.highlight ? <p className="cv-meta">{project.highlight}</p> : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section aria-labelledby="cv-oss">
          <h2 id="cv-oss">Open source</h2>
          <table>
            <thead>
              <tr>
                <th scope="col">Project</th>
                <th scope="col">Merged work</th>
              </tr>
            </thead>
            <tbody>
              {highlights.map((h) => (
                <tr key={h.repo}>
                  <th scope="row">
                    <ExternalLink href={h.href}>{h.name}</ExternalLink>
                  </th>
                  <td>
                    {h.text}
                    <p className="cv-meta">
                      {h.repo} · {h.stars} stars · {h.verb ?? "merged"} {h.when}
                    </p>
                  </td>
                </tr>
              ))}
              <tr>
                <th scope="row">
                  <ExternalLink href="https://github.com/GNOME-Nepal">GNOME Nepal</ExternalLink>
                </th>
                <td>
                  18 merged PRs across the Discord bot (rebuild, welcome DMs, events), the website (core team
                  application form) and the contributors tracker (Discord webhook, monthly data).
                  <p className="cv-meta">Community maintainer and top-5 contributor</p>
                </td>
              </tr>
              <tr>
                <th scope="row">GitHub</th>
                <td>
                  {githubStats.contributionsLastYear} contributions in the 12 months to {githubStats.snapshot} ·{" "}
                  {githubStats.originalRepos} original public repos · {githubStats.mergedPRs} merged pull requests
                </td>
              </tr>
            </tbody>
          </table>
          <table>
            <thead>
              <tr>
                <th scope="col">Repository</th>
                <th scope="col">Contribution</th>
              </tr>
            </thead>
            <tbody>
              {contributions
                .filter((c) => !isCovered(c.repo))
                .map((c) => (
                  <tr key={c.repo}>
                    <th scope="row">
                      <ExternalLink href={c.url}>{c.repo}</ExternalLink>
                    </th>
                    <td>
                      {c.summary}
                      <p className="cv-meta">{c.badge ?? `${c.prs} PR${c.prs === 1 ? "" : "s"}`}</p>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </section>

        <section aria-labelledby="cv-events">
          <h2 id="cv-events">Events &amp; community</h2>
          <table>
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Event</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => (
                <tr key={event.id}>
                  <th scope="row">{event.dateLabel}</th>
                  <td>
                    <strong>{event.title}</strong>
                    <span className="cv-meta">
                      {" "}
                      · {event.role} · {event.venue ? `${event.venue}, ` : ""}
                      {event.city}
                    </span>
                    <p>{event.description}</p>
                    <p className="cv-meta">
                      Organizers: {event.organizers.map((o) => o.name).join(", ")}
                      {event.sponsors?.length
                        ? ` · Partners: ${event.sponsors.map((s) => s.name).join(", ")}`
                        : ""}
                    </p>
                    {event.url || event.postUrl ? (
                      <p className="cv-links">
                        {event.url ? (
                          <ExternalLink href={event.url}>{event.ctaLabel ?? "Event site"}</ExternalLink>
                        ) : null}
                        {event.postUrl ? <ExternalLink href={event.postUrl}>LinkedIn post</ExternalLink> : null}
                      </p>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section aria-labelledby="cv-skills">
          <h2 id="cv-skills">Skills</h2>
          <table>
            <tbody>
              {skills.map((group) => (
                <tr key={group.category}>
                  <th scope="row">{group.category}</th>
                  <td>{group.items}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section aria-labelledby="cv-links">
          <h2 id="cv-links">Links</h2>
          <table>
            <thead>
              <tr>
                <th scope="col">Profile</th>
                <th scope="col">Address</th>
              </tr>
            </thead>
            <tbody>
              {links.map((link) => (
                <tr key={link.label}>
                  <th scope="row">{link.label}</th>
                  <td>
                    <ExternalLink href={link.href}>{link.text}</ExternalLink>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </article>
    </main>
  );
}
