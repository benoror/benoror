import { navigationHref } from '@workspace/data/shared/navigation';
import { LINKS } from '@workspace/data/shared/profile';
import type { IResumeAbout } from '@workspace/data/resume/schema';
import { Button } from '@workspace/ui/components/button';
import { MailIcon, GlobeIcon, NotebookIcon } from "lucide-react";
import { GitHubIcon } from '@/components/icons/GitHubIcon';
import { LinkedInIcon } from '@/components/icons/LinkedInIcon';
import { shortURL } from '@workspace/utils/url';

export default function Contact({
  about,
}: {
  about: IResumeAbout;
}) {
  const IconLink = ({ Icon, link, text }: { Icon: React.ElementType, link: string, text: string }) => {
    const href = navigationHref(link)
    if (!href) return null
    return (
      <div className="flex items-center gap-2">
        <Button
          className="size-8 border-sky-100 dark:border-sky-950"
          variant="outline"
          size="icon"
          asChild
        >
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={text}>
            <Icon className="size-4 text-brand-emphasis" />
          </a>
        </Button>
        <a href={href} target="_blank" rel="noopener noreferrer" className="text-brand-emphasis">
          {text}
        </a>
      </div>
    )
  }

  return (
    <div className="flex flex-wrap gap-4 pt-1 text-xs text-muted-foreground flex-col sm:flex-row sm:items-baseline">
      <IconLink Icon={MailIcon} link={`mailto:${about.public_email}`} text={shortURL(about.public_email)} />
      {about.cv_email && about.cv_email !== about.public_email ? (
        <IconLink Icon={MailIcon} link={`mailto:${about.cv_email}`} text={shortURL(about.cv_email)} />
      ) : null}
      <IconLink Icon={GlobeIcon} link={LINKS.website.url} text={shortURL(LINKS.website.url)} />
      <IconLink Icon={GitHubIcon} link={LINKS.github.url} text={shortURL(LINKS.github.url)} />
      <IconLink Icon={LinkedInIcon} link={LINKS.linkedin.url} text={shortURL(LINKS.linkedin.url)} />
      <IconLink Icon={NotebookIcon} link={LINKS.blog.url} text={shortURL(LINKS.blog.url)} />
    </div>
  )
}
