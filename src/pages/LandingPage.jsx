export default function LandingPage({ onGetStarted }) {
  return (
    <div className="relative min-h-[100svh] overflow-hidden animated-mesh-bg flex flex-col items-center justify-start md:justify-center px-5 py-12 md:py-0">
      {/* Hero Section */}
      <div className="relative z-10 max-w-4xl text-center space-y-6 md:space-y-8 my-auto">
        {/* Logo/Icon and App Name */}
        <div className="flex flex-col items-center gap-2">
          <div className="text-6xl sm:text-7xl md:text-8xl filter drop-shadow-[0_0_15px_rgba(201,169,110,0.3)] select-none">
            🏥
          </div>
          <div className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-wider text-accent uppercase filter drop-shadow-[0_0_12px_rgba(201,169,110,0.35)]">
            MediScan AI
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight font-heading text-text-primary tracking-tight">
          Understand Your{' '}
          <span className="bg-gradient-to-r from-accent via-accent-dark to-accent-secondary bg-clip-text text-transparent">
            Health Instantly
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-sm sm:text-base md:text-xl text-text-muted max-w-2xl mx-auto leading-relaxed font-light font-body">
          Upload lab reports, prescriptions, and skin photos to get structured health insights powered by AI.
        </p>

        {/* Features Preview */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-6 py-4 md:py-8">
          <div className="glass-card glass-card-hover p-6 flex flex-col items-center space-y-3 transition-all-custom">
            <div className="text-5xl filter drop-shadow-[0_0_8px_rgba(201,169,110,0.2)] select-none">📋</div>
            <h3 className="font-heading font-bold text-text-primary text-base">Lab Reports</h3>
            <p className="text-sm text-text-muted font-body">Analyze blood tests and health metrics</p>
          </div>
          <div className="glass-card glass-card-hover p-6 flex flex-col items-center space-y-3 transition-all-custom">
            <div className="text-5xl filter drop-shadow-[0_0_8px_rgba(201,169,110,0.2)] select-none">💊</div>
            <h3 className="font-heading font-bold text-text-primary text-base">Prescriptions</h3>
            <p className="text-sm text-text-muted font-body">Decode medicines and dosages</p>
          </div>
          <div className="glass-card glass-card-hover p-6 flex flex-col items-center space-y-3 transition-all-custom">
            <div className="text-5xl filter drop-shadow-[0_0_8px_rgba(201,169,110,0.2)] select-none">🧴</div>
            <h3 className="font-heading font-bold text-text-primary text-base">Skin Analysis</h3>
            <p className="text-sm text-text-muted font-body">Get personalized skin care tips</p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 md:pt-6">
          <button
            onClick={onGetStarted}
            className="w-full sm:w-auto bg-gradient-to-r from-accent to-accent-dark text-white font-bold h-[52px] px-12 rounded-full text-base sm:text-lg transition-all duration-200 active-scale-down shadow-[0_0_15px_rgba(201,169,110,0.3)] relative overflow-hidden group font-heading tracking-wide flex items-center justify-center gap-2"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-shimmer" />
            Get Started →
          </button>
          <button
            onClick={onGetStarted}
            className="w-full sm:w-auto border-2 border-accent/80 hover:border-accent text-accent hover:bg-accent/10 font-bold h-[52px] px-12 rounded-full text-base sm:text-lg transition-all duration-200 active-scale-down font-heading tracking-wide flex items-center justify-center"
          >
            Sign In
          </button>
        </div>
      </div>

      {/* Bottom Soft Glow Decoration */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-warm-white to-transparent opacity-80 z-0"></div>
    </div>
  );
}
