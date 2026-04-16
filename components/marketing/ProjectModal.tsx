"use client"

import * as Dialog from "@radix-ui/react-dialog"
import { X } from "lucide-react"
import Image from "next/image"
import type { Project } from "@/lib/marketing-data"

interface Props {
  project: Project | null
  open: boolean
  onClose: () => void
}

export default function ProjectModal({ project, open, onClose }: Props) {
  if (!project) return null

  return (
    <Dialog.Root open={open} onOpenChange={(v) => !v && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay
          className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm"
          style={{ animation: "fadeIn 0.2s ease both" }}
        />
        <Dialog.Content
          className="fixed left-1/2 top-1/2 z-[90] -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl p-8 outline-none"
          style={{
            background: "#141414",
            border: "1px solid #2A2A2A",
            animation: "fadeSlideUp 0.25s ease both",
          }}
        >
          {/* Close */}
          <Dialog.Close asChild>
            <button
              className="absolute top-5 right-5 text-white/60 hover:text-white transition-colors"
              aria-label="Fechar modal"
            >
              <X size={22} />
            </button>
          </Dialog.Close>

          {/* Header */}
          <div className="mb-6 pr-8">
            <div className="flex flex-wrap items-start gap-4 justify-between">
              <div>
                <h3
                  className="text-2xl font-bold text-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {project.clientName}
                </h3>
                <p
                  className="text-sm mt-1"
                  style={{ color: "#90532C", fontFamily: "var(--font-body)" }}
                >
                  {project.segment}
                </p>
              </div>
              <span
                className="text-sm"
                style={{ color: "#A0A0A0", fontFamily: "var(--font-body)" }}
              >
                {project.instagramHandle}
              </span>
            </div>
          </div>

          {/* Screenshots carousel */}
          <div
            className="flex gap-4 overflow-x-auto pb-4"
            style={{ scrollSnapType: "x mandatory" }}
          >
            {project.screenshots.map((src, i) => (
              <div
                key={i}
                className="relative flex-none rounded-xl overflow-hidden"
                style={{
                  scrollSnapAlign: "start",
                  width: 200,
                  aspectRatio: "9/16",
                  background: "#1A1A1A",
                  flexShrink: 0,
                }}
              >
                <Image
                  src={src}
                  alt={`${project.clientName} screenshot ${i + 1}`}
                  fill
                  sizes="200px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          {/* Instagram link */}
          <div className="mt-6">
            <a
              href={`https://instagram.com/${project.instagramHandle.replace("@", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-80"
              style={{ backgroundColor: "#90532C", fontFamily: "var(--font-body)" }}
            >
              Ver no Instagram →
            </a>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
