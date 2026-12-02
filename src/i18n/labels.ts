import type { Messages } from "./vi";
import type { ProjectType } from "@/data/projects";

/** Display name of each project type / service in the current language. */
export const typeLabels = (m: Messages): Record<ProjectType, string> => ({
  look: m.common.lookbook,
  cat: m.common.catalog,
  life: m.common.productLifestyle,
});

/** Two-digit counter, e.g. 3 → "03". */
export const pad2 = (n: number) => String(n).padStart(2, "0");
