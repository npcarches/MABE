import type { ProjectType } from "./projects";

/** A service with a process walkthrough (all three project types; only lookbook/catalog have fixed prices). */
export type Service = ProjectType;

/** Image key (see src/data/images.ts) for each process step; step text lives in the messages (flow.<service>.steps). */
export const FLOW_IMAGES: Record<Service, string[]> = {"cat":["cat-tui-farmhouse","cat-tui-vang","cat-xanh-nhat","cat-brillant","cat-tui-pema"],"look":["lb-4-1","lb-9-1","lb-5-1","lb-13-1","lb-14-1"],"life":["lp-1-1","lp-3-2","lp-10-3","lp-2-4","lp-11-5"]};

/** Key figures shown under a step in the process stepper (step index → flowBadges.* text). Same for every service. */
export const FLOW_BADGES: Partial<Record<number, "days" | "revisions">> = { 3: "days", 4: "revisions" };
