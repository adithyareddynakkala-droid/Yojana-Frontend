import { Sparkles } from 'lucide-react';

const stats = [
  { value: '100+', label: 'Government Schemes' },
  { value: '1000+', label: 'Citizens Assisted' },
  { value: 'AI Powered', label: 'Smart Recommendations' },
];

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - text */}
          <div>
            <span className="text-sm font-semibold text-green-600 uppercase tracking-wider">About</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              About Yojana
            </h2>
            <p className="mt-5 text-base text-gray-600 leading-relaxed">
              Yojana is an AI-powered government welfare recommendation platform built to simplify access to public welfare schemes. Instead of manually browsing multiple government websites, citizens can simply describe themselves and receive personalized scheme recommendations along with eligibility explanations and application guidance.
            </p>
            <p className="mt-4 text-base text-gray-600 leading-relaxed">
              Our mission is to bridge the gap between citizens and government welfare programs using the power of Artificial Intelligence, making scheme discovery effortless and accessible to every Indian.
            </p>

            <div className="mt-8 inline-flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-full">
              <Sparkles size={16} className="text-green-600" />
              <span className="text-sm font-medium text-green-700">Built for Digital India</span>
            </div>
          </div>

          {/* Right - stats */}
          <div className="grid sm:grid-cols-3 gap-4">
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-100 shadow-sm card-hover text-center ${
                  idx === 2 ? 'sm:col-span-3 lg:col-span-1' : ''
                }`}
              >
                <p className="text-3xl lg:text-4xl font-bold text-gradient-green">{stat.value}</p>
                <p className="mt-2 text-sm text-gray-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
