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
              <span className="text-white font-light">Note</span>
            </h1>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-8">
            <div className="bg-gradient-to-br w-full from-gray-900 via-black to-[#2a1a2a] flex justify-center min-h-40 items-center rounded-lg shadow-2xl h-max">
              <h2 className="text-4xl font-bold text-white">Redux</h2>
            </div>
           
        </main>
    </div>
  );
}
