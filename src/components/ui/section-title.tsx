import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
export function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal>
      <div className={cn(align === "center" && "text-center", className)}>
        <p className="label mb-6 flex items-center gap-3 text-muted-foreground">
          <span className="h-1.5 w-1.5 bg-primary" />
          {eyebrow}
        </p>
        <h2 className="display-title max-w-3xl">{title}</h2>
        {description && (
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
      </div>
    </Reveal>
  );
}
