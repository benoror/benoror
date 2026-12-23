import { LINKS } from "../../../shared/profile/index.js";
import {
  projectsItems,
  publicationsItems,
  talksItems,
  type PortfolioItem,
} from "../../portfolio/index.js";
import type { ChatbotSection, PortfolioSectionItem } from "../schema.js";

function mapPortfolioItem(item: PortfolioItem): PortfolioSectionItem {
  const websiteUrl = LINKS.website.url.replace(/\/$/, "");
  return {
    id: item.id,
    title: item.title,
    category: item.category,
    role: item.role,
    description: item.description,
    circa: item.circa,
    venue: item.venue,
    url: item.url,
    pageUrl: `${websiteUrl}/portfolio/${item.id}`,
    techStack: item.techStack,
    links: item.links,
  };
}

export function buildPortfolioSection(): ChatbotSection {
  return {
    id: "projects",
    kind: "portfolio",
    title: "Ben Orozco Projects and Portfolio",
    keywords: [
      "projects",
      "portfolio",
      "open source",
      "maker",
      "ai projects",
      "game",
      "gaming",
      "video games",
      "game development",
      "bloxcraft",
      "gba dev",
      "3d print",
      "3d printing",
      "controller tower",
      "build123d",
    ],
    aliases: [
      "what has ben built",
      "project work",
      "what games has ben developed",
      "has ben made games",
      "has ben done 3d printing",
    ],
    priority: 3,
    data: {
      overview:
        "Selected work spanning open source, SaaS products, experiments, talks, and publications.",
      projects: projectsItems.map(mapPortfolioItem),
      talks: talksItems.map(mapPortfolioItem),
      publications: publicationsItems.map(mapPortfolioItem),
    },
  };
}
