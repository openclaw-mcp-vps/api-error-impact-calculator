export default function Home() {
  const faqs = [
    {
      q: 'How does the revenue impact calculation work?',
      a: 'You configure your average revenue per request and customer lifetime value. We multiply error rates by these values to estimate real-time revenue loss and churn risk.'
    },
    {
      q: 'What data sources does it support?',
      a: 'Ingest errors via webhook, our lightweight SDK, or direct API calls. Works with any stack — Node, Python, Go, Ruby, and more.'
    },
    {
      q: 'How are SLA breach costs tracked?',
      a: 'Define your SLA thresholds and penalty amounts. The dashboard alerts you the moment error rates approach breach territory and logs cumulative exposure.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          API Monitoring
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Calculate the Real Business Impact<br className="hidden sm:block" /> of Your API Errors
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Stop guessing what downtime costs you. Monitor API errors and get instant estimates of revenue loss, customer churn risk, and SLA breach exposure — all in one real-time dashboard.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-base px-8 py-4 rounded-lg transition-colors duration-200"
        >
          Start Calculating — $16/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">No credit card required for 7-day trial. Cancel anytime.</p>

        {/* Metrics preview */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          {[
            { label: 'Revenue Lost (est.)', value: '$4,820', sub: 'last 24 hours' },
            { label: 'Churn Risk Score', value: '73 / 100', sub: '12 at-risk accounts' },
            { label: 'SLA Exposure', value: '$9,200', sub: '2 breaches pending' }
          ].map((m) => (
            <div key={m.label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="text-xs text-[#8b949e] uppercase tracking-wider mb-1">{m.label}</p>
              <p className="text-2xl font-bold text-[#58a6ff]">{m.value}</p>
              <p className="text-xs text-[#8b949e] mt-1">{m.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <p className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$16</p>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited API error ingestion',
              'Real-time revenue impact dashboard',
              'Churn risk scoring per account',
              'SLA breach tracking & alerts',
              'Webhook + SDK integration',
              'Email & Slack notifications',
              '90-day data retention'
            ].map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold mt-0.5">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-base py-3 rounded-lg transition-colors duration-200"
          >
            Get Started Now
          </a>
          <p className="mt-3 text-xs text-[#8b949e]">7-day free trial · Cancel anytime</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <p className="font-semibold text-white mb-2">{faq.q}</p>
              <p className="text-sm text-[#8b949e] leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} API Error Impact Calculator. All rights reserved.
      </footer>
    </main>
  )
}
