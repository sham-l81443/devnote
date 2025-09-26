import { ReactNode } from 'react';

interface SectionCardProps {
  children: ReactNode;
  title: string;
  description?: string | ReactNode;
  icon?: string;
  iconBg?: string;
  className?: string;
}

export default function SectionCard({ 
  children, 
  title, 
  description, 
  icon, 
  iconBg = 'bg-purple-600',
  className = '' 
}: SectionCardProps) {
  return (
    <section className={`bg-zinc-900/50 rounded-2xl p-8 border border-zinc-800 ${className}`}>
      {/* Header */}
      <div className="flex items-center mb-6">
        {icon && (
          <div className={`w-12 h-12 ${iconBg} rounded-lg flex items-center justify-center mr-4`}>
            <span className="text-2xl">{icon}</span>
          </div>
        )}
        <div>
          <h2 className="text-3xl font-bold text-white">{title}</h2>
          {description && (
            <div className="text-lg text-gray-300 mt-2 leading-relaxed">
              {description}
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-6">
        {children}
      </div>
    </section>
  );
}
