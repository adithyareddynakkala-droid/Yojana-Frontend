import { ArrowRight, Play, CheckCircle2 } from 'lucide-react';
import LaptopMockup from './LaptopMockup';
interface HeroProps {
  onFindSchemes: () => void;
  onExploreSchemes: () => void;
  onHowItWorks: () => void;
}

export default function Hero({ onFindSchemes, onExploreSchemes, onHowItWorks }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-hero pt-24 lg:pt-28 pb-16 lg:pb-24">
      {/* Decorative background blobs */}
      <div className="absolute top-20 right-0 w-72 h-72 bg-green-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left side */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-50 border border-green-200 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-medium text-green-700">AI-Powered Scheme Discovery</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-[1.1] tracking-tight">
              Find Government Schemes<br />
              You're <span className="text-gradient-green">Eligible For</span>
            </h1>

            <p className="mt-5 text-lg sm:text-xl font-semibold text-gray-700">
              <span className="text-gradient-blue">AI-Powered.</span>{' '}
              <span className="text-gradient-blue">Personalized.</span>{' '}
              <span className="text-gradient-blue">Simple.</span>
            </p>

            <p className="mt-4 text-base text-gray-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Yojana is an AI-powered assistant that helps citizens discover government welfare schemes based on their profile. Get personalized recommendations, understand eligibility, view required documents, and receive step-by-step application guidance—all in one place.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <button
                onClick={onFindSchemes}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-white bg-gradient-to-r from-green-600 to-green-700 rounded-xl shadow-lg shadow-green-200 hover:shadow-xl hover:shadow-green-200 hover:-translate-y-0.5 transition-all duration-200 active:scale-95"
              >
                Find My Schemes
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={onExploreSchemes}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-green-700 bg-green-50 border border-green-200 rounded-xl shadow-sm hover:shadow-md hover:bg-green-100 transition-all duration-200 active:scale-95"
              >
                Explore All Schemes
              </button>
              <button
                onClick={onHowItWorks}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-gray-700 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md hover:border-green-200 hover:text-green-700 transition-all duration-200 active:scale-95"
              >
                <Play size={16} className="text-green-600" />
                How It Works
              </button>
            </div>

            {/* Trust badges */}
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 justify-center lg:justify-start">
              {['100% Free', 'Secure', 'No Login Required'].map((item) => (
                <div key={item} className="flex items-center gap-1.5">
                  <CheckCircle2 size={16} className="text-green-600" />
                  <span className="text-sm font-medium text-gray-600">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - laptop */}
          <div className="relative">
            <LaptopMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
