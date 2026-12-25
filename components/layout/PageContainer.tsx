import { cn } from '@/lib/utils';

interface PageContainerProps {
  children: React.ReactNode;
  width?: 'default' | 'editorial' | 'wide';
  className?: string;
}

const widthClasses: Record<NonNullable<PageContainerProps['width']>, string> = {
  default: 'max-w-[1160px]',
  editorial: 'max-w-[820px]',
  wide: 'max-w-[1320px]',
};

export function PageContainer({
  children,
  width = 'default',
  className,
}: PageContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-5 sm:px-8 lg:px-10',
        widthClasses[width],
        className
      )}
    >
      {children}
    </div>
  );
}
