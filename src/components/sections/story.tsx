import { ArrowDownRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
const chapters = [
  {
    word: "THINK",
    caption: "Understand the requirements. Make room for the right questions.",
    label: "Clarity before complexity",
  },
  {
    word: "BUILD",
    caption: "Connect the moving parts. Shape the plan around the work.",
    label: "From intent to action",
  },
  {
    word: "SHIP",
    caption: "Keep progress visible. Bring the work together.",
    label: "A focus on delivery",
  },
];
export function Story() {
  return (
    <section id="approach" className="section-space border-y border-border bg-card">
      <div className="section-wrap grid gap-12 md:grid-cols-2">
        <div>
          <div className="story-frame">
            <p className="label text-muted-foreground">02 / The approach</p>
            <h2 className="display-title mt-8">
              THINK.
              <br />
              BUILD.
              <br />
              <span className="text-primary">SHIP.</span>
            </h2>
            <p className="mt-8 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A framework for the work.
              <br />
              Personal examples to be confirmed.
            </p>
            <ArrowDownRight className="mt-8 size-12 text-primary" />
          </div>
        </div>
        <div>
          {chapters.map((chapter, i) => (
            <Reveal key={chapter.word}>
              <article className="flex min-h-[340px] flex-col justify-center border-t border-border py-12 md:min-h-[480px]">
                <p className="label text-accent">
                  0{i + 1} / {chapter.label}
                </p>
                <h3 className="mt-6 font-display text-7xl font-bold">{chapter.word}</h3>
                <p className="mt-5 max-w-sm text-lg leading-relaxed text-muted-foreground">
                  {chapter.caption}
                </p>
                <div className="mt-8 flex gap-2" aria-hidden="true">
                  {chapters.map((item, j) => (
                    <span
                      key={item.word}
                      className={j === i ? "h-1 w-16 bg-primary" : "h-1 w-16 bg-border"}
                    />
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
