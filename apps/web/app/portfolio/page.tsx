import { portfolioItems } from "@workspace/data/web/portfolio"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import PortfolioClientTabs from "./portfolio-client-tabs" // New client component

export default function PortfolioPage() {
  const projects = portfolioItems.filter((item) => item.section === "projects")
  // Media folds talks + publications; item.section stays talks|publications for data/chatbot.
  const media = portfolioItems.filter(
    (item) => item.section === "talks" || item.section === "publications",
  )

  return (
    <main className="min-h-screen flex flex-col"> {/* Classes handled by client component now */}
      <Navbar current="Portfolio" />
      <PortfolioClientTabs projects={projects} media={media} />
      <Footer />
    </main>
  )
}
