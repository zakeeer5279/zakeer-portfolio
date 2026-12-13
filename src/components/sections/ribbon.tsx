import { capabilities } from "@/data/template";
export function Ribbon() {
  return (
    <div
      className="overflow-hidden border-b border-border bg-primary py-4 text-primary-foreground"
      aria-label="Project planning, stakeholder coordination, infrastructure operations, vendor coordination, workflow optimization"
    >
      <div className="ribbon-track flex" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {capabilities.map((label) => (
              <span
                key={label}
                className="flex items-center gap-10 px-5 font-display text-xl font-semibold uppercase"
              >
                {label}
                <span>✳</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
