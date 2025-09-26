interface TechCardProps {
  title: string;
  description: string;
  category: string;
}

export default function TechCard({ title, description, category }: TechCardProps) {
  return (
    <div className="group hover:scale-105 transition-all duration-300 cursor-pointer p-0.5 rounded-2xl bg-gradient-to-r from-gray-900 to-[#2a1a2a]">
      <div className="bg-zinc-950 rounded-2xl p-6 min-h-40 flex flex-col justify-between h-full">
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-purple-400 uppercase tracking-wider">
              {category}
            </span>
          </div>
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
            {title}
          </h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            {description}
          </p>
        </div>
        <div className="mt-4 flex items-center text-xs text-gray-500">
          <span>Learn More</span>
          <svg className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>
  );
}
