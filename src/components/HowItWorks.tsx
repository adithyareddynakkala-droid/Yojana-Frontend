import { User, Bot, Target, FileText, MessageCircle, ArrowDown } from 'lucide-react';

const steps = [
  {
    icon: User,
    title: 'Tell Us About Yourself',
    description: 'Enter your details or describe yourself naturally.',
    color: 'from-green-500 to-green-700',
    bg: 'bg-green-50',
  },
  {
    icon: Bot,
    title: 'AI Understands Your Profile',
    description: 'AI extracts age, income, occupation, education, state and other important details.',
    color: 'from-blue-500 to-blue-700',
    bg: 'bg-blue-50',
  },
  {
    icon: Target,
    title: 'Smart Scheme Matching',
    description: 'AI compares your profile against government welfare schemes.',
    color: 'from-emerald-500 to-teal-700',
    bg: 'bg-emerald-50',
  },
  {
    icon: FileText,
    title: 'Application Guidance',
    description: 'View benefits, eligibility, required documents and application process.',
    color: 'from-cyan-500 to-blue-700',
    bg: 'bg-cyan-50',
  },
  {
    icon: MessageCircle,
    title: 'Ask AI Anything',
    description: 'Ask follow-up questions about any scheme.',
    color: 'from-teal-500 to-green-700',
    bg: 'bg-teal-50',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-sm font-semibold text-green-600 uppercase tracking-wider">Process</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            How It Works
          </h2>
          <p className="mt-4 text-gray-600">
            Five simple steps from describing yourself to getting personalized scheme recommendations.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line on mobile */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-200 to-blue-200 md:hidden" />

          <div className="space-y-4 md:space-y-0">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isLast = idx === steps.length - 1;
              return (
                <div key={step.title}>
                  <div className="relative flex items-start gap-4 md:gap-6 md:items-center">
                    {/* Step number circle */}
                    <div className={`relative z-10 flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg md:w-14 md:h-14`}>
                      <Icon size={22} className="text-white" />
                      <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white border-2 border-green-500 flex items-center justify-center text-xs font-bold text-green-700">
                        {idx + 1}
                      </span>
                    </div>

                    {/* Card */}
                    <div className={`flex-1 ${step.bg} rounded-2xl p-5 border border-gray-100 shadow-sm card-hover`}>
                      <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-1">{step.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
                    </div>
                  </div>

                  {/* Connecting arrow */}
                  {!isLast && (
                    <div className="flex justify-center py-3 md:py-4">
                      <ArrowDown size={20} className="text-green-400 animate-bounce" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
