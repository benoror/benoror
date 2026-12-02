import { RESUME_VARIANTS, getCoverLetter } from './variants/index.js';
import type { ICoverLetterDocument } from './schema.js';

export const BASE_COVER_LETTER: ICoverLetterDocument = {
  title: 'Ben Orozco - Cover Letter',
  targetRole: 'Hands-on Engineering Leader & Builder · VP of Engineering / Director of Engineering / CTO',
  recipient: 'Hiring team',
  greeting: 'Dear hiring team,',
  paragraphs: [
    'I am a hands-on engineering leader and builder. Across VP of Engineering and CTO roles, I have led products from early stage through high-growth scale while staying close to architecture, delivery, product decisions, and the work itself.',
    'At Apptegy, I spent nearly six years, almost five of them as VP of Engineering, helping hire, organize, and lead a distributed organization of 140+ engineers through Series C. I also drove architecture simplification and led the org-wide rollout of AI-assisted engineering. At Trivelta, I now lead the backoffice teams as Engineering Manager, including the move of our data workloads from AWS Athena to ClickHouse (OLAP): 60x faster, 10x cheaper, saving roughly $50k/month.',
    'These days a lot of my hands-on work is in agentic engineering: pushing the domain language into the codebases (DDD) and building verification loops so AI agents ship reliable software alongside engineers. My value is still the combination of organizational leadership and technical judgment: building teams, coaching managers and engineers, aligning roadmaps with business priorities, setting architecture direction, and stepping into systems or code when direct involvement improves the outcome.',
    'I would welcome a conversation about how that combination could help your organization scale its products, engineering systems, and people.',
  ],
  closing: 'Best regards,',
  signature: 'Ben Orozco',
  summary: 'General cover letter positioning Ben Orozco as a hands-on engineering leader and builder, with VP of Engineering / CTO scope, the Apptegy and Trivelta ClickHouse results, and agentic engineering plus DDD.',
};

export const COVER_LETTERS: Record<string, ICoverLetterDocument> = Object.fromEntries(
  Object.keys(RESUME_VARIANTS)
    .map((slug) => {
      const coverLetter = getCoverLetter(slug);
      return coverLetter ? [slug, coverLetter] : null;
    })
    .filter((entry): entry is [string, ICoverLetterDocument] => Boolean(entry))
);
