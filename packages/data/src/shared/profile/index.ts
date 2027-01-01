import { BEAR_BLOG, PRODUCTION } from "@workspace/utils/sites";
import type { FeedSource, LinkEntry } from './schema.js';
import { SOCIAL_POSTS } from './social-posts.js';

export const PERSONAL = {
  full_name: "Benjamin Orozco Rios",
  short_name: 'Ben Orozco',
  private_email: 'benoror@gmail.com',
};

// Public identities are stable for SEO and feed matching. Resolve these with
// navigationHref at the point of use, never by changing the canonical base.
export const LINKS = {
  website: {
    url: PRODUCTION.web,
    legend: "Website",
  },
  portfolio: {
    url: PRODUCTION.portfolio,
    legend: "Portfolio",
  },
  resume: {
    url: PRODUCTION.resume,
    legend: "Resume",
  },
  cv: {
    url: PRODUCTION.cv,
    legend: "CV",
  },
  resume_pdf: {
    url: `${PRODUCTION.resume}/pdf/Ben%20Orozco%20-%20Resume.pdf`,
    legend: "Resume (PDF)",
  },
  cover_letter: {
    url: `${PRODUCTION.resume}/cover-letter`,
    legend: "Cover Letter",
  },
  cover_letter_pdf: {
    url: `${PRODUCTION.resume}/pdf/Ben%20Orozco%20-%20Cover%20Letter.pdf`,
    legend: "Cover Letter (PDF)",
  },
  resume_markdown: {
    url: `${PRODUCTION.resume}/resume.md`,
    legend: "Resume (Markdown)",
  },
  notes: {
    url: PRODUCTION.notes,
    legend: "Wiki",
  },
  blog: {
    url: PRODUCTION.blog,
    legend: "Blog",
  },
  bear_blog: {
    url: BEAR_BLOG,
  },
  feed: {
    url: `${PRODUCTION.feed}/feed.rss`,
    legend: "RSS Feed",
  },
  feed_page: {
    url: PRODUCTION.feed,
    legend: "Activity Feed",
  },
  dotfiles: {
    url: PRODUCTION.dotfiles,
    legend: "Dotfiles",
  },
  github: {
    url: "https://github.com/benoror",
    legend: "GitHub",
  },
  twitter: {
    url: "https://twitter.com/benoror",
    legend: "X / Twitter",
  },
  linkedin: {
    url: "https://linkedin.com/in/benoror",
    legend: "LinkedIn",
  },
  instagram: {
    url: "https://instagram.com/benoror",
  },
  bluesky: {
    url: "https://bsky.app/profile/benoror.bsky.social",
    legend: "Bluesky",
  },
  goodreads: {
    url: "https://www.goodreads.com/user/show/7573098",
    legend: "Goodreads",
  },
  medium: {
    url: "https://benoror.medium.com",
  },
  blogspot: {
    url: "https://benjiorozco.blogspot.com",
  },
  pop_podcast: {
    url: PRODUCTION.podcast,
    legend: "Pursuit of Polymathy Podcast",
  },
  product_hunt: {
    url: "https://producthunt.com/@benoror",
  },
  stack_overflow: {
    url: "https://stackoverflow.com/users/171809/ben-orozco",
  },
} satisfies Record<string, LinkEntry>;

export const FEED_SOURCES: FeedSource[] = [
  {
    id: "bear_blog",
    name: "Blog",
    site_url: LINKS.bear_blog.url,
    rss_url: `${BEAR_BLOG}/feed/?type=rss`,
    status: "active",
  },
  {
    id: "notes",
    name: "Wiki",
    site_url: LINKS.notes.url,
    rss_url: `${LINKS.notes.url}/index.xml`,
    status: "active",
    note: "Quartz RSS feed for published wiki pages.",
  },
  {
    id: "medium",
    name: "Medium",
    site_url: LINKS.medium.url,
    rss_url: "https://medium.com/feed/@benoror",
    status: "active",
  },
  {
    id: "blogger",
    name: "Blogger",
    site_url: LINKS.blogspot.url,
    rss_url: "https://benjiorozco.blogspot.com/feeds/posts/default?alt=rss",
    status: "active",
  },
  {
    id: "gist_starred_own",
    name: "Gists",
    site_url: "https://gist.github.com/benoror/starred",
    rss_url: "https://gist.github.com/benoror/starred.atom",
    status: "active",
    note: "Filtered to entries authored under the benoror namespace.",
  },
  {
    id: "x_posts",
    name: "X",
    site_url: "https://x.com/benoror",
    manual_items: SOCIAL_POSTS.filter((post) => post.platform === "x"),
    status: "manual",
    note: "Hand-curated posts; X does not provide an official public RSS for this feed.",
  },
  {
    id: "bluesky_posts",
    name: "Bluesky",
    site_url: LINKS.bluesky.url,
    status: "active",
    note: "Public author feed from Bluesky API (excluding replies and reposts).",
  },
  {
    id: "linkedin_posts",
    name: "LinkedIn",
    site_url: LINKS.linkedin.url,
    manual_items: SOCIAL_POSTS.filter((post) => post.platform === "linkedin"),
    status: "manual",
    note: "Hand-curated posts; LinkedIn does not provide an official public RSS endpoint for member posts.",
  },
  {
    id: "stack_overflow",
    name: "Stack Overflow",
    site_url: "https://stackoverflow.com/users/171809/ben-orozco?tab=questions&sort=votes",
    rss_url: "https://stackoverflow.com/feeds/user/171809",
    status: "active",
    note: "Public Stack Overflow user feed (recent activity).",
  },
  {
    id: "pocketcasts_starred",
    name: "Pocket Casts Starred",
    site_url: "https://pocketcasts.com/starred",
    status: "private",
    note: "Pocket Casts starred items are account-scoped and not publicly exposed via RSS.",
  },
];

export const HOME = {
  title: PERSONAL.short_name,
  header: "Hands-on Engineering Leader & Builder",
  public_email: "hello@benoror.com",
  about_me: `I'm Ben Orozco, a hands-on engineering leader and builder based in Monterrey.

These days a lot of my building time goes into agentic engineering: pushing the domain language into the codebases ([DDD](https://martinfowler.com/bliki/DomainDrivenDesign.html)) and building verification loops so AI agents ship reliable software alongside engineers. I care about teams that own problems instead of following steps, simplicity that scales, and shipping things people actually use.

I led engineering at [Apptegy](https://www.apptegy.com), was CTO at [HealthTree](https://www.healthtree.org) and [Ecaresoft](https://www.ecaresoft.com) ([Nimbo](https://www.nimbo-x.com)), and founded [BaseQL](https://www.baseql.com), a developer tool that was acquired. On the side I ship [Inbundly](https://inbundly.com) and host [Pursuit of Polymathy Podcast](${LINKS.pop_podcast.url}).`,
};

export const SKILLS = [
  { name: 'Technical Leadership', slug: 'technical-leadership' },
  { name: 'Management', slug: 'management' },
  { name: 'AI-Assisted Engineering', slug: 'ai-tools' },
  { name: 'Agentic Workflows', slug: 'multi-agent-orchestration' },
  { name: 'Full-stack Development', slug: 'backend' },
  { name: 'Systems Design', slug: 'technical-leadership' },
  { name: 'Domain-Driven Design', slug: 'technical-leadership' },
  { name: 'Backend Architecture', slug: 'backend' },
  { name: 'Frontend UI/UX', slug: 'frontend' },
  { name: 'Product & UX', slug: 'product' },
  { name: 'DevOps Infrastructure', slug: 'devops' },
];

export const INTERESTS = [
  "Building & Shipping Products",
  "Software Engineering Craft",
  "Engineering Leadership & Culture",
  "Startups and Entrepreneurship",
  "Artificial Intelligence",
  "Open Source & Dev Tools",
  "Books, Podcasts & Writing",
  "Crypto & Decentralized Systems",
  "Science, Sci-Fi, and History",
  "Technology, Business & Economics",
];

export { SOCIAL_POSTS, type FeedSource, type LinkEntry };
export type { SocialPost, SocialPostPlatform } from "./schema.js";
