import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'How does Yojana work?',
    answer:
      'Yojana uses AI to analyze your profile—age, income, occupation, education, state, and other details—and matches it against a database of 100+ government welfare schemes. Simply describe yourself in natural language, and the AI recommends schemes you are eligible for, along with benefits, required documents, and application guidance.',
  },
  {
    question: 'Is my data secure?',
    answer:
      'Yes. Yojana does not store your personal data permanently. Conversations are processed in real-time to provide recommendations and are not saved to any server. Your privacy is our top priority.',
  },
  {
    question: 'Do I need to create an account?',
    answer:
      'No. Yojana is designed to be accessible to everyone without any login or account creation. You can start finding schemes immediately—just describe yourself to the AI assistant.',
  },
  {
    question: 'Can I apply directly through Yojana?',
    answer:
      'Yojana provides step-by-step application guidance, including required documents, eligibility criteria, and links to official portals. While you cannot submit applications directly through our platform, we guide you to the correct government portal for each scheme.',
  },
  {
    question: 'Which government schemes are supported?',
    answer:
      'Yojana covers 100+ central and state government welfare schemes including education scholarships, housing, loans, skill development, farmer support, healthcare, and more. New schemes are added regularly to keep the recommendations up to date.',
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-sm font-semibold text-green-600 uppercase tracking-wider">FAQ</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-gray-600">
            Everything you need to know about Yojana.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={faq.question}
                className={`bg-white rounded-2xl border transition-all duration-200 ${
                  isOpen ? 'border-green-200 shadow-md' : 'border-gray-200 shadow-sm'
                }`}
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className={`text-base font-semibold ${isOpen ? 'text-green-700' : 'text-gray-900'}`}>
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`flex-shrink-0 text-gray-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-green-600' : ''
                    }`}
                  />
                </button>
                <div
                  className="accordion-content"
                  style={{ maxHeight: isOpen ? '300px' : '0', opacity: isOpen ? 1 : 0 }}
                >
                  <p className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
