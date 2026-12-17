// /llms.txt: a plain-text summary of the site for AI answer engines
// (https://llmstxt.org). Generated from the same data as the pages.
import { events } from "@/data/events";
import { faq } from "@/data/faq";
import { contributions, projects } from "@/data/projects";
import { PERSON, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${PERSON.name}`,
    "",
    `> ${PERSON.description}`,
    "",
    `Location: ${PERSON.city}, ${PERSON.country} (UTC+5:45). Contact: ${PERSON.email}.`,
    `Profiles: ${PERSON.sameAs.join(", ")}`,
    "",
    "## Pages",
    `- [Home](${SITE_URL}/): profile card for Prarambha Bashyal`,
    `- [Visual portfolio](${SITE_URL}/visual-portfolio): overview, featured projects, experience`,
    `- [CV](${SITE_URL}/cv): plain text CV with experience, projects, open source, events, skills and links`,
    `- [Work](${SITE_URL}/visual-portfolio/work): all projects with source, downloads and setup guides`,
    `- [Events](${SITE_URL}/visual-portfolio/events): hackathons, game jams and community events`,
    `- [Open source](${SITE_URL}/visual-portfolio/oss): upstream contributions and GitHub stats`,
    `- [About](${SITE_URL}/visual-portfolio/about): story, skills, timeline and FAQ`,
    `- [Contact](${SITE_URL}/visual-portfolio/contact): email and profiles`,
    "",
    "## Projects",
    ...projects.map(
      (p) =>
        `- [${p.title}](${(!p.comingSoon && p.liveUrl) || p.githubUrl || `${SITE_URL}/visual-portfolio/work`}) (${p.category}, ${p.year}): ${p.description}`,
    ),
    "",
    "## Events",
    ...events.map(
      (e) =>
        `- ${e.title} (${e.dateLabel}, ${e.venue ? `${e.venue}, ` : ""}${e.city}). Organized by ${e.organizers
          .map((o) => o.name)
          .join(", ")}${e.sponsors?.length ? `; partners: ${e.sponsors.map((o) => o.name).join(", ")}` : ""}. My role: ${e.role}. ${e.description}`,
    ),
    "",
    "## Upstream contributions",
    ...contributions.map((c) => `- [${c.repo}](${c.url}): ${c.summary}`),
    "",
    "## FAQ",
    ...faq.flatMap((f) => [`### ${f.q}`, f.a, ""]),
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
