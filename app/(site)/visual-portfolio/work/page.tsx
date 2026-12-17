"use client";

import React, { useState } from "react";
import { projects, projectCategories } from "@/data/projects";
import { CtaBanner } from "@/components/CtaBanner";
import { ProjectCard } from "@/components/ProjectCard";

export default function Work() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...projectCategories];

  const filteredProjects =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
    <div className="pt-32 pb-24 px-6 max-w-6xl mx-auto">
      <div className="mb-16">
        <p className="font-mono text-[10px] tracking-widest uppercase text-primary mb-4">
          {"// PORTFOLIO"}
        </p>
        <h1 className="font-display font-bold text-4xl md:text-6xl mb-6">
          Selected Work
        </h1>
        <p className="text-text-2 text-lg max-w-2xl">
          A collection of ecosystems, tools, and systems built to solve problems or explore “how it works.”
        </p>
      </div>

      <div className="flex flex-wrap gap-3 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            aria-pressed={filter === cat}
            className={`px-6 py-2 rounded-full text-xs font-mono transition-all ${
              filter === cat
                ? "bg-primary text-black"
                : "border border-border-2 text-text-muted hover:border-text-muted"
            }`}
          >
            {cat}
            <span className="ml-2 opacity-60">
              {cat === "All" ? projects.length : projects.filter((p) => p.category === cat).length}
            </span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
    <CtaBanner
      eyebrow="// COLLABORATE"
      title="Want to build, fork or ship one of these together?"
      body="Every project is open source. Open an issue or PR, or reach out about internships and collaborations."
      primary={{ label: "Get in touch", href: "/visual-portfolio/contact" }}
      secondary={{ label: "GitHub profile ↗", href: "https://github.com/Prarambha369", external: true }}
    />
    </>
  );
}
