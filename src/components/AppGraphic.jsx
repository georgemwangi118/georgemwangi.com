// Illustrated mobile-banking mockup used in place of a photo.
const txns = [
  { name: "Wallet top-up", meta: "Today · 09:24", amount: "+5,000.00", in: true },
  { name: "Loan repayment", meta: "Yesterday", amount: "−3,250.00" },
  { name: "Partner transfer", meta: "Mon", amount: "+12,400.00", in: true },
];

export default function AppGraphic() {
  return (
    <div className="relative px-6 py-6 lg:-mt-24" role="img" aria-label="Illustration of a mobile banking app with an API response and a verified KYC check">
      <div className="absolute inset-4 rounded-[2.5rem] bg-gradient-to-br from-violet/50 to-sky-400/25 blur-2xl" aria-hidden="true" />

      {/* Phone */}
      <div className="relative mx-auto w-full max-w-[15.5rem] rounded-[2.4rem] border border-white/20 bg-[#0E0C24] p-2.5 shadow-2xl shadow-black/50">
        <div className="overflow-hidden rounded-[1.9rem] bg-gradient-to-b from-indigo-950 to-[#0E0C24]">
          <div className="flex justify-center pt-2">
            <span className="h-1.5 w-16 rounded-full bg-white/15" />
          </div>

          <div className="px-4 pb-5 pt-4">
            <p className="text-[11px] text-muted">Good morning 👋</p>

            <div className="mt-3 rounded-2xl bg-gradient-to-br from-violet to-indigo-500 p-4 shadow-lg shadow-violet/30">
              <p className="text-[10px] uppercase tracking-wider text-white/70">Available balance</p>
              <p className="mt-1 text-xl font-extrabold text-white">KES 248,500</p>
              <p className="mt-3 font-mono text-[10px] text-white/70">•••• 4821</p>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[10px] text-body">
              {["Send", "Pay", "Loans"].map((a) => (
                <div key={a} className="rounded-xl border border-white/10 bg-white/[0.04] py-2">
                  <span className="mx-auto mb-1 block h-5 w-5 rounded-full bg-gradient-to-br from-violet-pale to-sky-soft opacity-90" />
                  {a}
                </div>
              ))}
            </div>

            <p className="mt-4 text-[10px] font-semibold uppercase tracking-wider text-muted">Recent</p>
            <ul className="mt-2 space-y-2">
              {txns.map((t) => (
                <li key={t.name} className="flex items-center justify-between rounded-xl bg-white/[0.04] px-3 py-2">
                  <div>
                    <p className="text-[11px] font-semibold text-white">{t.name}</p>
                    <p className="text-[9px] text-muted">{t.meta}</p>
                  </div>
                  <span className={`font-mono text-[10px] ${t.in ? "text-mint" : "text-body"}`}>{t.amount}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Floating API response */}
      <div className="card absolute left-0 top-0 px-3 py-2 font-mono text-[10px] shadow-xl shadow-black/40 sm:text-[11px]" aria-hidden="true">
        <p className="text-sky-soft">
          POST <span className="text-body">/v1/transfers</span>
        </p>
        <p className="mt-0.5 text-mint">201 Created · 84ms</p>
      </div>

      {/* Floating KYC badge */}
      <div className="card absolute bottom-12 right-0 flex items-center gap-2 px-3 py-2 shadow-xl shadow-black/40" aria-hidden="true">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-400/20 text-xs text-mint">✓</span>
        <div>
          <p className="text-[11px] font-semibold text-white">KYC verified</p>
          <p className="text-[9px] text-muted">Identity check passed</p>
        </div>
      </div>
    </div>
  );
}
