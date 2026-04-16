"use client"

import { Sparkles } from "@/components/ui/sparkles"
import { InfiniteSlider } from "@/components/ui/infinite-slider"
import { ProgressiveBlur } from "@/components/ui/progressive-blur"
import { partners } from "@/lib/marketing-data"

export default function Partners() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ background: "#0D0D0D" }}
    >
      <div className="mx-auto pt-24 sm:pt-32 w-full max-w-3xl px-6">
        <div
          className="text-center text-2xl sm:text-3xl md:text-4xl text-white"
          style={{ fontFamily: "var(--font-display)" }}
        >
          <span className="text-[#90532C]">Marcas que confiam</span>
          <br />
          <span>no Grupo Naja.</span>
        </div>

        <div className="relative mt-10 h-[80px] w-full">
          <InfiniteSlider
            className="flex h-full w-full items-center"
            duration={30}
            gap={48}
          >
            {partners.map((partner) => (
              <PartnerLogoText key={partner.name} name={partner.name} />
            ))}
            {/* Repeat names for visual richness */}
            <PartnerLogoText name="Fox Eventos" />
            <PartnerLogoText name="TransObra" />
            <PartnerLogoText name="RTv" />
            <PartnerLogoText name="Naja Studio" />
          </InfiniteSlider>
          <ProgressiveBlur
            className="pointer-events-none absolute top-0 left-0 h-full w-[120px] sm:w-[200px]"
            direction="left"
            blurIntensity={1}
          />
          <ProgressiveBlur
            className="pointer-events-none absolute top-0 right-0 h-full w-[120px] sm:w-[200px]"
            direction="right"
            blurIntensity={1}
          />
        </div>
      </div>

      <div className="relative -mt-24 sm:-mt-32 h-72 sm:h-96 w-full overflow-hidden [mask-image:radial-gradient(50%_50%,white,transparent)]">
        {/* Black gradient halo (was purple in original) */}
        <div className="absolute inset-0 before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_bottom_center,#000000,transparent_70%)] before:opacity-40" />
        {/* Sphere */}
        <div className="absolute -left-1/2 top-1/2 aspect-[1/0.7] z-10 w-[200%] rounded-[100%] border-t border-white/20 bg-zinc-900" />
        {/* White sparkles */}
        <Sparkles
          density={1200}
          className="absolute inset-x-0 bottom-0 h-full w-full [mask-image:radial-gradient(50%_50%,white,transparent_85%)]"
          color="#ffffff"
        />
      </div>
    </section>
  )
}

function PartnerLogoText({ name }: { name: string }) {
  return (
    <span
      className="text-xl sm:text-2xl font-semibold text-white/70 hover:text-white transition-colors whitespace-nowrap"
      style={{ fontFamily: "var(--font-body)" }}
    >
      {name}
    </span>
  )
}
