import { navigationHref } from '@workspace/data/shared/navigation';
import Markdown from 'react-markdown'
import SkillBadge from './SkillBadge';
import { scrollToSkill } from '@/lib/scrollToSkill';

export default function MDDescription({ markdown }: { markdown: string }) {
  return (
    <Markdown components={{
      p: ({ children }) => <>{children}</>,
      a({ href, children, title }) {
        const isSkillAnchor = href?.startsWith('#')
        const handleClick = isSkillAnchor
          ? (e: React.MouseEvent) => {
              e.preventDefault()
              scrollToSkill(href!.slice(1))
            }
          : undefined

        return (
          <SkillBadge>
            <a href={href && navigationHref(href)} title={title} onClick={handleClick}>{children}</a>
          </SkillBadge>
        )
      }
    }}>{markdown}</Markdown>
  )
}