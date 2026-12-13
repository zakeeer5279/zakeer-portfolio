import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { PrimaryButton, SecondaryButton } from "@/components/ui/buttons";
import { Reveal } from "@/components/ui/reveal";
import { profile } from "@/data/portfolio";
import profileImage from "@/assets/profile.jpg";
import { SocialIcons } from "@/components/ui/social-icons";
export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden border-b border-border pt-36">
      <div
        aria-hidden="true"
        className="hero-background-word pointer-events-none absolute inset-x-0 top-36 text-center text-hero-word"
      >
        PORTFOLIO
      </div>
      <div className="section-wrap relative">
        <div className="flex justify-between gap-6 border-b border-border pb-5">
          <span className="label text-muted-foreground">Zakeer Shaik / Personal portfolio</span>
          <span className="label hidden text-muted-foreground sm:block">
            Planning · People · Progress
          </span>
        </div>
        <div className="grid items-center gap-10 pb-14 pt-16 md:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <p className="label mb-7 flex items-center gap-2 text-muted-foreground">
              <span className="size-1.5 bg-primary" />
              Project management & operations
            </p>
            <h1 className="hero-name">
              ZAKEER
              <br />
              <span className="text-primary">SHAIK.</span>
            </h1>
            <p className="mt-6 text-xl sm:text-2xl">Associate Project Manager</p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              At the intersection of infrastructure, people, and thoughtful execution.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryButton href="#projects">
                Explore my work <ArrowUpRight className="size-4" />
              </PrimaryButton>
              <SecondaryButton href="#contact">Get in touch</SecondaryButton>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <SocialIcons />
              <a
                href={profile.resumeUrl}
                download
                className="label flex min-h-11 items-center gap-2 text-muted-foreground hover:text-foreground"
              >
                <Download className="size-4" />
                Resume
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="relative mx-auto w-full max-w-[430px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[160px] border border-border bg-card">
              <img
                src={profileImage}
                alt="Portrait of Zakeer"
                width={1024}
                height={1024}
                fetchPriority="high"
                className="size-full object-cover transition-transform duration-700 hover:scale-[1.025]"
              />
              <div className="absolute bottom-0 inset-x-0 flex items-center justify-between border-t border-border bg-card/95 px-6 py-5">
                <span className="label">A considered approach.</span>
                <ArrowUpRight className="size-5 text-primary" />
              </div>
            </div>
            <span className="absolute -left-5 top-16 hidden h-24 w-1 bg-primary md:block" />
            <span className="label absolute right-4 top-6 rounded-full bg-background px-3 py-2 text-foreground">
              The person behind the work
            </span>
          </Reveal>
        </div>
        <div className="flex items-center justify-between border-t border-border py-6">
          <p className="label text-muted-foreground">
            A portfolio in progress. A perspective on delivery.
          </p>
          <a
            href="#about"
            aria-label="Scroll to About"
            className="grid size-11 place-items-center rounded-full border border-border"
          >
            <ArrowDown className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
