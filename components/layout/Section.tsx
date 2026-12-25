import { cn } from '@/lib/utils';
import { PageContainer } from './PageContainer';

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  divider?: boolean;
  spacing?: 'compact' | 'default' | 'generous';
  width?: 'default' | 'editorial' | 'wide';
  className?: string;
  containerClassName?: string;
}

const spacingClasses: Record<NonNullable<SectionProps['spacing']>, string> = {
  compact: 'py-10 sm:py-14',
  default: 'py-14 sm:py-20',
  generous: 'py-18 sm:py-26',
};

export function Section({
  children,
  id,
  divider = false,
  spacing = 'default',
  width = 'default',
  className,
  containerClassName,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        spacingClasses[spacing],
        divider && 'border-t border-border-hairline',
        className
      )}
    >
      <PageContainer width={width} className={containerClassName}>
        {children}
      </PageContainer>
    </section>
  );
}
