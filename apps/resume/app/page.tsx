import ResumePageContent from '@/components/ResumePageContent';
import { BASE_RESUME_DOCUMENT } from '@workspace/data/resume';
import { buildResumePersonJsonLd, serializeJsonLd } from '@/lib/jsonLd';
import { getAbsoluteResumeUrl } from '@/lib/resumeUrls';

export default function Page() {
  const resumeUrl = getAbsoluteResumeUrl();
  const personJsonLd = serializeJsonLd(buildResumePersonJsonLd(resumeUrl));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personJsonLd }} />
      <ResumePageContent document={BASE_RESUME_DOCUMENT} resumeUrl={resumeUrl} />
    </>
  );
}
