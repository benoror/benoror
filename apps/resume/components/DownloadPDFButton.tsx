'use client'

import { Button } from '@workspace/ui/components/button'
import { Download } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { COVER_LETTER_PDF_PATH, RESUME_PDF_PATH } from '@/lib/resumeUrls'

const PDF_BY_PATH: Record<string, string> = {
  '/': RESUME_PDF_PATH,
  '/cover-letter': COVER_LETTER_PDF_PATH,
}

export default function DownloadPDFButton(){
  const pathname = usePathname()
  const href = pathname ? PDF_BY_PATH[pathname] : undefined

  if (!href) {
    return null
  }

  function handleClick() {
    window.open(href, '_blank')
  }

  return (
    <Button onClick={handleClick} className="print:hidden cursor-pointer text-foreground" variant={'outline'} size="icon">
      <Download width={20} strokeWidth={1.25} className="text-foreground" />
    </Button>
  )

}
