/** Presentation-only review state. Original owner data stays untouched. */
export const templateNav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];
export const capabilities = [
  "Project Planning",
  "Stakeholder Coordination",
  "Infrastructure Operations",
  "Vendor Coordination",
  "Workflow Optimization",
];
export const processSteps = ["Plan", "Coordinate", "Execute", "Monitor", "Deliver"];
export const reviewCopy = "Details to be confirmed";
// Existing social handles are not verified. Do not expose them as genuine links.
export const reviewedSocialLinks: { label: string; url: string }[] = [];
