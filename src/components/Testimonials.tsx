import { Star, GraduationCap, Wheat, Store } from 'lucide-react';

const testimonials = [
  {
    icon: GraduationCap,
    name: 'Priya Sharma',
    role: 'Engineering Student',
    location: 'Andhra Pradesh',
    avatar: 'PS',
    color: 'from-blue-500 to-blue-700',
    quote:
      "As a student from a low-income family, I didn't know which scholarships I was eligible for. Yojana recommended the PM Scholarship Scheme and National Overseas Scholarship within seconds. It saved me weeks of research!",
  },
  {
    icon: Wheat,
    name: 'Ramesh Kumar',
    role: 'Farmer',
    location: 'Telangana',
    avatar: 'RK',
    color: 'from-green-500 to-green-700',
    quote:
      "I've been farming for 15 years but never knew about PM Kisan Samman Nidhi. Yojana understood my situation instantly and explained the eligibility and documents needed. The application process was so clear.",
  },
  {
    icon: Store,
    name: 'Anita Desai',
    role: 'Small Business Owner',
    location: 'Maharashtra',
    avatar: 'AD',
    color: 'from-emerald-500 to-teal-700',
    quote:
      "Starting my tailoring business was hard without capital. Yojana suggested PM Mudra Loan and Stand-Up India scheme. The step-by-step guidance made applying for the loan straightforward and stress-free.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-sm font-semibold text-green-600 uppercase tracking-wider">Testimonials</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            What Our Users Say
          </h2>
          <p className="mt-4 text-gray-600">
            Real stories from citizens who discovered government schemes with Yojana.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => {
            const Icon = t.icon;
            return (
              <div key={t.name} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm card-hover flex flex-col">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm text-gray-700 leading-relaxed flex-1">"{t.quote}"</p>

                {/* User */}
                <div className="mt-6 flex items-center gap-3 pt-4 border-t border-gray-100">
                  <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-semibold text-sm shadow-md`}>
                    {t.avatar}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                    <div className="flex items-center gap-1.5">
                      <Icon size={12} className="text-gray-400" />
                      <span className="text-xs text-gray-500">{t.role} • {t.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
