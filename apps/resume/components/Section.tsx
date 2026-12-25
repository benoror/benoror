import { cn } from '@workspace/ui/lib/utils';
import { ReactNode } from 'react';

export default function Section({
  id,
  title,
  icon,
  children,
  className,
}: {
  id?: string;
  title?: string;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id ?? title?.toLowerCase().replace(/\s+/g, "-")} className={cn("flex flex-col items-center gap-3 print:gap-2 w-full", className)}>
      {title && (
        <h2 className="text-xl print:text-lg font-medium text-brand-emphasis print:break-after-avoid [&_svg]:size-6 [&_svg]:inline [&_svg]:align-text-bottom">
          {icon} {title}
        </h2>
      )}
      {children}
    </section>
  )
}
