const steps = [
  {
    number: '01',
    title: 'Create your workspace',
    description: 'Sign up in seconds and set up your team workspace. Invite members, configure roles, and you are ready to go.',
    color: 'from-primary-500 to-blue-500'
  },
  {
    number: '02',
    title: 'Connect your tools',
    description: 'Integrate with your existing stack — GitHub, Slack, Figma, and 200+ more. Everything in one place.',
    color: 'from-purple-500 to-pink-500'
  },
  {
    number: '03',
    title: 'Automate & collaborate',
    description: 'Set up smart workflows, assign tasks, and collaborate in real-time. Let automation handle the rest.',
    color: 'from-green-500 to-emerald-500'
  },
  {
    number: '04',
    title: 'Ship with confidence',
    description: 'Track progress, review analytics, and ship faster than ever. Your team deserves better tooling.',
    color: 'from-orange-500 to-yellow-500'
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-purple-400 font-semibold text-sm uppercase tracking-widest">How it Works</span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-extrabold text-white">Up and running in minutes</h2>
          <p className="mt-4 max-w-xl mx-auto text-gray-400 text-lg">
            No complicated setup. No long onboarding. Just sign up and start building.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connector Line (desktop) */}
          <div className="hidden lg:block absolute top-10 left-[calc(12.5%+1rem)] right-[calc(12.5%+1rem)] h-px bg-gradient-to-r from-primary-500 via-purple-500 to-orange-500 opacity-30" />

          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <div className={`relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white font-black text-lg shadow-lg mb-5`}>
                {step.number}
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
