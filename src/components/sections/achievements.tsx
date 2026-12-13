import { ImagePlus, FileBadge, ArrowUpRight } from "lucide-react";
import { SectionTitle } from "@/components/ui/section-title";
import { Reveal } from "@/components/ui/reveal";
export function Achievements() {
  return (
    <section id="achievements" className="section-space">
      <div className="section-wrap">
        <SectionTitle
          eyebrow="03 / Moments & milestones"
          title="Beyond the everyday."
          description="A space for the moments, milestones, and learning along the way."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {["Work in focus", "Learning & credentials", "Moments that matter"].map((title, i) => (
            <Reveal key={title} className={i === 0 ? "md:col-span-2 md:row-span-2" : ""}>
              <div className="group flex h-full min-h-[240px] flex-col justify-between rounded-lg border border-border bg-card p-7">
                <div className="flex justify-between">
                  <span className="label text-muted-foreground">
                    Owner-supplied content pending
                  </span>
                  <ArrowUpRight className="size-4 text-muted-foreground" />
                </div>
                <div className="flex flex-1 items-center justify-center py-10">
                  {i === 1 ? (
                    <FileBadge className="size-12 text-muted-foreground" strokeWidth={1} />
                  ) : (
                    <ImagePlus className="size-12 text-muted-foreground" strokeWidth={1} />
                  )}
                </div>
                <div>
                  <h3 className="font-display text-3xl font-semibold uppercase">{title}</h3>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Photo or certificate to be added after review.
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
