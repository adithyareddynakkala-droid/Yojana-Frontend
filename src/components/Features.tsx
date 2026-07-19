import { Bot, FileCheck, ClipboardList, MessageSquare, Search, Globe } from 'lucide-react';

const features = [
  {
    icon: Bot,
    title: 'AI Personalized Recommendations',
    description: 'Receive government scheme recommendations based on your personal profile.',
    color: 'from-green-500 to-green-700',
    bg: 'bg-green-50',
  },
  {
    icon: FileCheck,
    title: 'Eligibility Checker',
    description: 'Instantly know why you qualify for a scheme.',
    color: 'from-blue-500 to-blue-700',
    bg: 'bg-blue-50',
  },
  {
    icon: ClipboardList,
    title: 'Required Documents',
    description: 'View personalized document checklists before applying.',
    color: 'from-emerald-500 to-teal-700',
    bg: 'bg-emerald-50',
  },
  {
    icon: MessageSquare,
    title: 'AI Assistant',
    description: 'Ask questions in natural language and receive simple explanations.',
    color: 'from-indigo-500 to-blue-700',
    bg: 'bg-indigo-50',
  },
  {
    icon: Search,
    title: 'Smart Search',
    description: 'Search and compare welfare schemes quickly.',
    color: 'from-cyan-500 to-blue-700',
    bg: 'bg-cyan-50',
  },
  {
    icon: Globe,
    title: 'Easy to Understand',
    description: 'Government information explained in simple language.',
    color: 'from-teal-500 to-green-700',
    bg: 'bg-teal-50',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-sm font-semibold text-green-600 uppercase tracking-wider">Features</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            Why Choose Yojana?
          </h2>
          <p className="mt-4 text-gray-600">
            Everything you need to discover and apply for government welfare schemes, powered by AI.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="card-hover group bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:border-green-200"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-200 shadow-md`}>
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
