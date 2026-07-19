import { GraduationCap, Home, Briefcase, Wrench, Send } from 'lucide-react';

const schemes = [
  { icon: GraduationCap, name: 'PM Scholarship Scheme', tag: 'Education', color: 'text-blue-600 bg-blue-50' },
  { icon: Home, name: 'PM Awas Yojana', tag: 'Housing', color: 'text-green-600 bg-green-50' },
  { icon: Briefcase, name: 'PM Mudra Loan', tag: 'Business/Loan', color: 'text-orange-600 bg-orange-50' },
  { icon: Wrench, name: 'PM Skill Development', tag: 'Training', color: 'text-purple-600 bg-purple-50' },
];

export default function LaptopMockup() {
  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* Monument SVG outlines in background */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none"
        viewBox="0 0 600 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Dome */}
        <ellipse cx="300" cy="120" rx="90" ry="30" stroke="#16A34A" strokeWidth="1.5" />
        <path d="M210 120 Q210 30 300 30 Q390 30 390 120" stroke="#16A34A" strokeWidth="1.5" fill="none" />
        <rect x="185" y="120" width="230" height="8" stroke="#16A34A" strokeWidth="1" />
        <rect x="195" y="128" width="210" height="120" stroke="#16A34A" strokeWidth="1" />
        {/* Columns */}
        {[220, 250, 280, 310, 340, 370].map((x) => (
          <rect key={x} x={x} y="128" width="6" height="120" stroke="#16A34A" strokeWidth="1" />
        ))}
        {/* Pillar base */}
        <rect x="175" y="248" width="250" height="10" stroke="#16A34A" strokeWidth="1" />
        {/* Steps */}
        <rect x="160" y="258" width="280" height="8" stroke="#16A34A" strokeWidth="1" />
        <rect x="145" y="266" width="310" height="8" stroke="#16A34A" strokeWidth="1" />
        {/* Side towers */}
        <rect x="60" y="150" width="80" height="180" stroke="#16A34A" strokeWidth="1" />
        <path d="M60 150 Q100 110 140 150" stroke="#16A34A" strokeWidth="1" fill="none" />
        <rect x="460" y="150" width="80" height="180" stroke="#16A34A" strokeWidth="1" />
        <path d="M460 150 Q500 110 540 150" stroke="#16A34A" strokeWidth="1" fill="none" />
      </svg>

      {/* Laptop shell */}
      <div className="relative">
        {/* Screen bezel */}
        <div className="bg-gray-800 rounded-t-2xl p-2 shadow-2xl">
          {/* Top bar */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-900 rounded-t-xl mb-0">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
            <div className="flex-1 mx-4 h-4 bg-gray-700 rounded-full flex items-center px-3">
              <span className="text-[8px] text-gray-400">yojana.demo/assistant</span>
            </div>
          </div>

          {/* Screen content */}
          <div className="bg-white rounded-b-xl overflow-hidden" style={{ height: '340px' }}>
            <div className="flex h-full">
              {/* Chat area */}
              <div className="flex-1 flex flex-col">
                {/* Chat header */}
                <div className="flex items-center gap-2 px-4 py-2.5 border-b border-gray-100 bg-gray-50">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center">
                    <span className="text-white text-[8px] font-bold">AI</span>
                  </div>
                  <span className="text-[11px] font-semibold text-gray-800">AI Scheme Assistant</span>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-white">
                  {/* AI message */}
                  <div className="flex gap-2 items-start">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-green-500 to-green-700 flex-shrink-0 flex items-center justify-center mt-0.5">
                      <span className="text-white text-[7px] font-bold">AI</span>
                    </div>
                    <div className="chat-bubble-ai px-3 py-2 max-w-[75%]">
                      <p className="text-[10px] text-gray-700 leading-relaxed">
                        Hello 👋 Tell me about yourself and I'll find government schemes you're eligible for.
                      </p>
                    </div>
                  </div>

                  {/* User message */}
                  <div className="flex justify-end">
                    <div className="chat-bubble-user px-3 py-2 max-w-[75%]">
                      <p className="text-[10px] text-white leading-relaxed">
                        I am a 20-year-old engineering student from Andhra Pradesh. My family income is ₹2 lakh.
                      </p>
                    </div>
                  </div>

                  {/* AI response */}
                  <div className="flex gap-2 items-start">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-green-500 to-green-700 flex-shrink-0 flex items-center justify-center mt-0.5">
                      <span className="text-white text-[7px] font-bold">AI</span>
                    </div>
                    <div className="chat-bubble-ai px-3 py-2 max-w-[75%]">
                      <p className="text-[10px] text-gray-700 leading-relaxed">
                        Great! Based on your information, here are some schemes you may qualify for.
                      </p>
                    </div>
                  </div>

                  {/* Typing dots */}
                  <div className="flex gap-1 px-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>

                {/* Input */}
                <div className="px-3 py-2 border-t border-gray-100 bg-white flex items-center gap-2">
                  <div className="flex-1 bg-gray-50 rounded-full px-3 py-1.5 border border-gray-200">
                    <span className="text-[9px] text-gray-400">Type your message...</span>
                  </div>
                  <button className="w-6 h-6 rounded-full bg-green-600 flex items-center justify-center">
                    <Send size={9} className="text-white ml-0.5" />
                  </button>
                </div>
              </div>

              {/* Right panel - schemes */}
              <div className="w-36 border-l border-gray-100 bg-gray-50 flex flex-col">
                <div className="px-3 py-2.5 border-b border-gray-100">
                  <p className="text-[9px] font-semibold text-gray-700">Top Schemes for You</p>
                </div>
                <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
                  {schemes.map((scheme) => {
                    const Icon = scheme.icon;
                    return (
                      <div key={scheme.name} className="bg-white rounded-lg p-2 border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <div className={`w-4 h-4 rounded flex items-center justify-center flex-shrink-0 ${scheme.color}`}>
                            <Icon size={9} />
                          </div>
                          <p className="text-[8.5px] font-semibold text-gray-800 leading-tight">{scheme.name}</p>
                        </div>
                        <span className={`text-[7.5px] font-medium px-1.5 py-0.5 rounded-full ${scheme.color}`}>
                          {scheme.tag}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Laptop base */}
        <div className="bg-gray-700 h-3 rounded-b-sm mx-4 shadow-lg" />
        <div className="bg-gray-600 h-1.5 rounded-b-xl mx-0 shadow-xl" />
      </div>
    </div>
  );
}
