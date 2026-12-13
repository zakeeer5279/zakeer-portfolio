import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SecondaryButton } from "@/components/ui/buttons";
import { Results } from "@/components/sections/results";
export function About() {
  return (
    <section id="about" className="section-space">
      <div className="section-wrap">
        <Reveal>
          <p className="label mb-8 text-muted-foreground">01 / The introduction</p>
          <h2 className="display-title max-w-4xl">
            Big-picture thinking.
            <br />
            Detail-driven <span className="italic-highlight text-accent">execution.</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <p className="label text-muted-foreground">A little about me</p>
            <p className="mt-5 font-editorial text-2xl italic">People. Planning. Possibility.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-base leading-relaxed text-muted-foreground">
              My work brings together project planning, stakeholder coordination, infrastructure
              operations, and technology-driven workflows.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              Full biography and professional details to be confirmed.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-x-6">
              {[
                ["Name", "Zakeer Shaik"],
                ["Focus", "Project coordination"],
                ["Location", "Details to be confirmed"],
                ["Interests", "Details to be confirmed"],
              ].map(([label, value]) => (
                <div key={label} className="border-t border-border py-5">
                  <dt className="label text-muted-foreground">{label}</dt>
                  <dd className="mt-2 text-sm">{value}</dd>
                </div>
              ))}
            </dl>
            <SecondaryButton href="#journey" className="mt-5">
              Explore the journey <ArrowUpRight className="size-4" />
            </SecondaryButton>
          </Reveal>
        </div>
        <Results />
      </div>
    </section>
  );
}
