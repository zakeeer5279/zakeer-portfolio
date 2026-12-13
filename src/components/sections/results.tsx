import { Reveal } from "@/components/ui/reveal";
export function Results() {
  return (
    <Reveal>
      <div className="mt-20 border-y border-border py-8">
        <div className="mb-7 flex flex-wrap justify-between gap-3">
          <p className="label">Impact, in perspective</p>
          <p className="label text-muted-foreground">Metrics pending owner review</p>
        </div>
        <dl className="grid grid-cols-2 gap-8 md:grid-cols-5">
          {["Projects", "Infrastructure", "Partnerships", "Operations", "Workflows"].map(
            (label) => (
              <div key={label}>
                <dd
                  className="font-display text-4xl text-muted-foreground"
                  aria-label={`${label}: to be confirmed`}
                >
                  —
                </dd>
                <dt className="mt-2 text-sm">{label}</dt>
                <p className="mt-1 text-xs text-muted-foreground">To be confirmed</p>
              </div>
            ),
          )}
        </dl>
      </div>
    </Reveal>
  );
}
