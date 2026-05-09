export default function LandingPage({ onGetStarted }) {
  return (
    <div className="relative min-h-[100svh] overflow-hidden bg-gradient-to-br from-blue-50 via-white to-green-50 flex flex-col items-center justify-start md:justify-center px-4 py-6 md:py-0">
      {/* Hero Section */}
      <div className="relative z-10 max-w-4xl text-center space-y-4 md:space-y-8">
        {/* Logo/Icon */}
        <div className="text-5xl sm:text-6xl md:text-8xl mb-1 md:mb-6 animate-bounce">
          🏥
        </div>

        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
          Understand Your{' '}
          <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            Health Instantly
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-sm sm:text-base md:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Upload lab reports, prescriptions, and skin photos to get structured health insights powered by AI.
        </p>

        {/* Features Preview */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 py-4 md:py-12">
          <div className="flex flex-col items-center space-y-3">
            <div className="text-5xl">📋</div>
            <h3 className="font-semibold text-gray-900">Lab Reports</h3>
            <p className="text-sm text-gray-600">Analyze blood tests and health metrics</p>
          </div>
          <div className="flex flex-col items-center space-y-3">
            <div className="text-5xl">💊</div>
            <h3 className="font-semibold text-gray-900">Prescriptions</h3>
            <p className="text-sm text-gray-600">Decode medicines and dosages</p>
          </div>
          <div className="flex flex-col items-center space-y-3">
            <div className="text-5xl">🧴</div>
            <h3 className="font-semibold text-gray-900">Skin Analysis</h3>
            <p className="text-sm text-gray-600">Get personalized skin care tips</p>
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center pt-2 md:pt-8">
          <button
            onClick={onGetStarted}
            className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 sm:py-4 px-8 sm:px-12 rounded-lg text-base sm:text-lg transition-all transform hover:scale-105 shadow-lg"
          >
            Get Started →
          </button>
          <button className="w-full sm:w-auto border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-bold py-3 sm:py-4 px-8 sm:px-12 rounded-lg text-base sm:text-lg transition-colors">
            Learn More
          </button>
        </div>
      </div>

      {/* Bottom Wave Decoration */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 md:h-32 bg-gradient-to-t from-blue-100 to-transparent opacity-50"></div>
    </div>
  );
}
