import type { ProjectType } from "./projects";

/** A service with a process walkthrough (all three project types; only lookbook/catalog have fixed prices). */
export type Service = ProjectType;

/** Image key (see src/data/images.ts) for each process step; step text lives in the messages (flow.<service>.steps). */
export const FLOW_IMAGES: Record<Service, string[]> = {"cat":["cat-tui-farmhouse","cat-tui-vang","cat-xanh-nhat","cat-brillant","cat-tui-pema"],"look":["look-lrc-0","look-em-4","look-lrc-16","look-em-13","look-lrc-6"],"life":["lp-1-1","lp-3-2","lp-10-3","lp-2-4","lp-11-5"]};
