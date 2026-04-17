'use client';

import { useState } from 'react';

const faqs = [
  {
    q: 'Is there a free plan available?',
    a: 'Yes! Our Starter plan is completely free, forever. It includes 3 projects, 5 team members, and 5GB of storage — perfect for getting started.'
  },
  {
    q: 'Can I switch plans at any time?',
    a: 'Absolutely. You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we will prorate any billing differences.'
  },
  {
    q: 'Do you offer a free trial for paid plans?',
    a: 'Yes, all paid plans come with a 14-day free trial. No credit card required to start. You only pay when you decide to continue.'
  },
  {
    q: 'How does team billing work?',
    a: 'You pay a flat monthly or annual fee based on your plan. There are no per-seat charges on the Pro plan. Enterprise pricing is based on your team size and needs.'
  },
  {
    q: 'Is my data secure?',
    a: 'Security is our top priority. We use AES-256 encryption at rest and in transit, offer SSO, two-factor authentication, and are SOC 2 Type II certified.'
  },
  {
    q: 'What integrations do you support?',
    a: 'We support 200+ integrations including GitHub, GitLab, Jira, Slack, Figma, Notion, Zapier, and many more. Custom integrations are available on the Enterprise plan.'
  }
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-rose-400 font-semibold text-sm uppercase tracking-widest">FAQ</span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-extrabold text-white">Frequently asked questions</h2>
          <p className="mt-4 text-gray-400 text-lg">Can not find your answer? <a href="#" className="text-primary-400 hover:underline">Chat with us.</a></p>
        </div>

        {/* Accordion */}
        <div className="flex flex-col gap-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left"
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              >
                <span className="text-white font-medium">{faq.q}</span>
                <svg
                  className={`w-5 h-5 text-gray-400 transition-transform flex-shrink-0 ml-4 ${
                    openIdx === idx ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIdx === idx && (
                <div className="px-6 pb-5">
                  <p className="text-gray-400 text-sm leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
