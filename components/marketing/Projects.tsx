"use client"

import { useState } from "react"
import Image from "next/image"
import { projects, type Project } from "@/lib/marketing-data"
import ProjectModal from "./ProjectModal"

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <section id="projetos" className="py-24" style={{ background: "#141414" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <h2
          className="text-4xl lg:text-5xl font-bold text-white mb-12"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Projetos
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href="#contato"
            className="px-8 py-4 rounded-full text-base font-semibold transition-colors duration-200"
            style={{
              border: "1px solid #2A2A2A",
              color: "#ffffff",
              fontFamily: "var(--font-body)",
            }}
            onMouseEnter={(e) => {
              ;(e.currentTarget as HTMLAnchorElement).style.borderColor = "#90532C"
            }}
            onMouseLeave={(e) => {
              ;(e.currentTarget as HTMLAnchorElement).style.borderColor = "#2A2A2A"
            }}
          >
            Ver todos os Projetos
          </a>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        open={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}

function ProjectCard({
  project,
  onClick,
}: {
  project: Project
  onClick: () => void
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative w-full rounded-2xl overflow-hidden cursor-pointer text-left"
      style={{ aspectRatio: "3/4", background: "#1A1A1A" }}
      aria-label={`Ver projeto ${project.clientName}`}
    >
      <Image
        src={project.coverImage}
        alt={project.clientName}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-500"
        style={{ transform: hovered ? "scale(1.05)" : "scale(1)" }}
      />

      {/* Default dark overlay */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)",
          opacity: 1,
        }}
      />

      {/* Hover overlay */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: "rgba(0,0,0,0.5)",
          opacity: hovered ? 1 : 0,
        }}
      />

      {/* Text reveal */}
      <div
        className="absolute inset-0 flex flex-col justify-end p-6 transition-all duration-300"
        style={{
          opacity: hovered ? 1 : 0.7,
          transform: hovered ? "translateY(0)" : "translateY(8px)",
        }}
      >
        <p
          className="text-xs font-semibold uppercase tracking-widest mb-1"
          style={{ color: "#90532C", fontFamily: "var(--font-body)" }}
        >
          {project.segment}
        </p>
        <h3
          className="text-lg font-bold text-white"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {project.clientName}
        </h3>
        <p
          className="text-sm mt-1"
          style={{ color: "#A0A0A0", fontFamily: "var(--font-body)" }}
        >
          {project.instagramHandle}
        </p>
      </div>
    </button>
  )
}
