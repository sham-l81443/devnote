import TechCard from '@/components/TechCard';
import Link from 'next/link';
import { REACT_STATE_MANAGEMENT_TECHNOLOGIES } from '@/constants/technologies';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-[#2a1a2a]">
      {/* Navigation */}
      <nav className="backdrop-blur-sm ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-start items-center h-16">
            <h1 className="text-3xl font-extrabold text-white relative tracking-wider">
              <span className="bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
                Dev
              </span>
              <span className="text-white font-extrabold">Note</span>
            </h1>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            State Management
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Master modern state management solutions with comprehensive guides, 
            interactive examples, and best practices for React applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REACT_STATE_MANAGEMENT_TECHNOLOGIES.map((tech) => (
            <Link key={tech.id} href={tech.route}>
              <TechCard 
                title={tech.title}
                description={tech.description}
                category={tech.category}
              />
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
