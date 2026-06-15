export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          <span className="w-2 h-2 rounded-full bg-green-400 inline-block animate-pulse"></span>
          Live in Slack
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
          See exactly how much your{" "}
          <span className="text-[#58a6ff]">meetings cost</span>{" "}
          in real time
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Slack Meeting Cost Meter tracks voice and video channel activity and posts a live dollar ticker — so your team always knows what a meeting is worth.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get Started — $5/mo
        </a>
        <p className="mt-3 text-sm text-[#8b949e]">Cancel anytime. Installs in under 2 minutes.</p>

        <div className="mt-14 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-8 h-8 rounded bg-[#58a6ff] flex items-center justify-center text-[#0d1117] font-bold text-sm flex-shrink-0">$</div>
            <div>
              <p className="text-white font-semibold text-sm">#engineering-standup</p>
              <p className="text-[#8b949e] text-xs">Meeting Cost Meter</p>
            </div>
          </div>
          <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-sm">
            <p className="text-[#58a6ff]">💰 Meeting in progress — 6 attendees</p>
            <p className="text-[#c9d1d9] mt-1">Running cost: <span className="text-green-400 font-bold">$47.20</span></p>
            <p className="text-[#8b949e] text-xs mt-1">Duration: 23 min · Avg rate: $125/hr</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$5</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited Slack workspaces",
              "Real-time cost ticker in channels",
              "Custom hourly rates per user",
              "Weekly cost summary reports",
              "Priority email support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-green-400">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors text-sm"
          >
            Start Free Trial
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="border-b border-[#30363d] pb-6">
            <h3 className="text-white font-semibold mb-2">How does it calculate meeting costs?</h3>
            <p className="text-[#8b949e] text-sm">You set an hourly rate for each team member (or use a default). When a meeting starts in a Slack channel, the app multiplies attendee count by their rates and updates the running total every minute.</p>
          </div>
          <div className="border-b border-[#30363d] pb-6">
            <h3 className="text-white font-semibold mb-2">Does it record audio or video?</h3>
            <p className="text-[#8b949e] text-sm">No. It only monitors channel membership events via the Slack Events API — no audio, video, or message content is ever accessed or stored.</p>
          </div>
          <div className="pb-6">
            <h3 className="text-white font-semibold mb-2">Which Slack plan do I need?</h3>
            <p className="text-[#8b949e] text-sm">Any paid Slack plan (Pro, Business+, or Enterprise Grid) supports the Events API required for real-time channel tracking.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] py-8 text-center text-[#8b949e] text-sm">
        <p>© {new Date().getFullYear()} Slack Meeting Cost Meter. Not affiliated with Slack Technologies.</p>
      </footer>
    </main>
  );
}
