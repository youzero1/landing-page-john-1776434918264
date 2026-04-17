const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CTO at Luminary',
    avatar: 'SC',
    color: '#a78bfa',
    content: 'Nexora completely transformed how our engineering team operates. We cut our deployment time by 60% in the first month alone. Absolutely game-changing.'
  },
  {
    name: 'Marcus Johnson',
    role: 'Product Lead at Velocity',
    avatar: 'MJ',
    color: '#34d399',
    content: 'The collaboration features are unmatched. Our remote team finally feels like we are all in the same room. I cannot imagine going back to our old workflow.'
  },
  {
    name: 'Priya Sharma',
    role: 'Founder at NovaBuild',
    avatar: 'PS',
    color: '#f87171',
    content: 'As a founder, I wear many hats. Nexora lets me manage everything from product roadmap to team communication without switching between 10 different apps.'
  },
  {
    name: 'Tom Eriksson',
    role: 'Engineering Manager at Drift',
    avatar: 'TE',
    color: '#60a5fa',
    content: 'The analytics dashboard alone is worth the subscription. We finally have visibility into what is slowing us down and can actually do something about it.'
  },
  {
    name: 'Aiko Tanaka',
    role: 'Design Director at Forma',
    avatar: 'AT',
    color: '#fb923c',
    content: 'Integrating Figma with our project management was seamless. Designers and engineers are now speaking the same language. 10/10 would recommend.'
  },
  {
    name: 'David Laurent',
    role: 'VP Engineering at Scalr',
    avatar: 'DL',
    color: '#fbbf24',
    content: 'We evaluated 8 platforms before choosing Nexora. The combination of power, simplicity, and price is unbeatable. Our team was onboarded in a single afternoon.'
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-green-400 font-semibold text-sm uppercase tracking-widest">Testimonials</span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-extrabold text-white">Loved by teams everywhere</h2>
          <p className="mt-4 max-w-xl mx-auto text-gray-400 text-lg">
            Do not just take our word for it — hear from the teams who ship with Nexora every day.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-gray-900 border border-gray-800 rounded-2xl p-6 flex flex-col gap-4">
              {/* Stars */}
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <svg key={s} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              {/* Content */}
              <p className="text-gray-300 text-sm leading-relaxed flex-1">&ldquo;{t.content}&rdquo;</p>
              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-gray-800">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                  style={{ backgroundColor: t.color }}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
