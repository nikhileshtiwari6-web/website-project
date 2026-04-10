import { cn } from '../lib/utils';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeader({ title, subtitle, description, centered = true, className }: SectionHeaderProps) {
  return (
    <div className={cn('mb-16', centered ? 'text-center' : 'text-left', className)}>
      {subtitle && (
        <h2 className="text-blue-600 font-bold text-lg mb-4 uppercase tracking-widest">
          {subtitle}
        </h2>
      )}
      <h3 className="text-4xl font-bold text-blue-900 mb-6 leading-tight">
        {title}
      </h3>
      {description && (
        <p className={cn('text-gray-600 max-w-2xl leading-relaxed', centered ? 'mx-auto' : '')}>
          {description}
        </p>
      )}
    </div>
  );
}
