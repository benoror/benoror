import { LINKS } from '@workspace/data/shared/profile';

const PUBLIC_RESUME_ROOT_URL = LINKS.resume.url.replace(/\/$/, '');

export function getResumePath(slug?: string): string {
  return slug ? `/${slug}` : '/';
}

export function getResumeMarkdownPath(slug?: string): string {
  return slug ? `/${slug}/resume.md` : '/resume.md';
}

export function getCoverLetterPath(slug?: string): string {
  return slug ? `/${slug}/cover-letter` : '/cover-letter';
}

export function getAbsoluteResumeUrl(slug?: string): string {
  return slug ? `${PUBLIC_RESUME_ROOT_URL}/${slug}` : PUBLIC_RESUME_ROOT_URL;
}

export function getAbsoluteResumeMarkdownUrl(slug?: string): string {
  return `${PUBLIC_RESUME_ROOT_URL}${getResumeMarkdownPath(slug)}`;
}

export function getAbsoluteCoverLetterUrl(slug?: string): string {
  return `${PUBLIC_RESUME_ROOT_URL}${getCoverLetterPath(slug)}`;
}

export const RESUME_PDF_PATH = '/pdf/Ben Orozco - Resume.pdf'
export const COVER_LETTER_PDF_PATH = '/pdf/Ben Orozco - Cover Letter.pdf'

export function getResumePdfPath(): string {
  return RESUME_PDF_PATH
}

export function getCoverLetterPdfPath(): string {
  return COVER_LETTER_PDF_PATH
}

export function getAbsoluteResumePdfUrl(): string {
  return `${PUBLIC_RESUME_ROOT_URL}${encodePdfPath(RESUME_PDF_PATH)}`
}

export function getAbsoluteCoverLetterPdfUrl(): string {
  return `${PUBLIC_RESUME_ROOT_URL}${encodePdfPath(COVER_LETTER_PDF_PATH)}`
}

function encodePdfPath(path: string): string {
  return path.split('/').map((segment) => (segment ? encodeURIComponent(segment) : '')).join('/')
}
