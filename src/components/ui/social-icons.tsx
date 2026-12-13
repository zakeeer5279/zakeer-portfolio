import { Mail, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/portfolio";
import { reviewedSocialLinks } from "@/data/template";
import { cn } from "@/lib/utils";
export function SocialIcons({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-3", className)}>
      <li>
        <a
          className="flex min-h-11 items-center gap-2 text-xs hover:text-accent"
          href={`mailto:${profile.email}`}
          aria-label="Email Zakeer"
        >
          <Mail className="size-4" />
          Email <ArrowUpRight className="size-3" />
        </a>
      </li>
      {reviewedSocialLinks.map((link) => (
        <li key={link.url}>
          <a className="text-xs" href={link.url} target="_blank" rel="noreferrer">
            {link.label}
          </a>
        </li>
      ))}
      <li className="label text-muted-foreground">Social links under review</li>
    </ul>
  );
}
