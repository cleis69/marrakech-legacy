import type { LangueGuide } from "../slugs";
import type { GuidesLangue } from "../types";
import { guidesEn } from "./en";
import { guidesFr } from "./fr";

/** Les six guides, en français et en anglais. */
export const contenuGuides: Record<LangueGuide, GuidesLangue> = { fr: guidesFr, en: guidesEn };
