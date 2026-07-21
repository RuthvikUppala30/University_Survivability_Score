import { calcFin, hrColor, hrLabel } from "../utils/finance.js";

const ACCEPT_CFG = {
  Safe:        { color: "#15803d", bg: "#f0fdf4", border: "#bbf7d0" },
  Likely:      { color: "#1d4ed8", bg: "#eff6ff", border: "#bfdbfe" },
  Competitive: { color: "#c2410c", bg: "#fff7ed", border: "#fed7aa" },
  Reach:       { color: "#7e22ce", bg: "#faf5ff", border: "#e9d5ff" },
};

function ListCard({ uni, degreeId, g4, transport, onClick }) {
  const fin = calcFin(uni, degreeId, g4, transport);
  const ac  = ACCEPT_CFG[uni.acceptLabel] || ACCEPT_CFG.Likely;
  const hc  = hrColor(fin.hrsHybridTotal);

  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-white border border-gray-200 hover:border-gray-400 transition-colors p-4"
    >
      {/* Scholarship flag */}
      {fin.qualifies && (
        <div className="text-xs font-semibold text-blue-700 mb-2">
          🎓 {uni.scholarship.label} — {uni.scholarship.amount}
        </div>
      )}

      {/* Name row */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <div className="text-sm font-bold text-gray-900 truncate">{uni.name}</div>
          <div className="text-xs text-gray-500 mt-0.5">
            {uni.city}, {uni.state} · Rank #{uni.ranking}
            {uni.intlPct && ` · ${uni.intlPct}% international`}
          </div>
        </div>
        <span
          className="text-xs font-semibold px-2 py-1 border shrink-0"
          style={{ color: ac.color, background: ac.bg, borderColor: ac.border }}
        >
          {uni.acceptLabel}
        </span>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-4 gap-2 mb-3">
        {[
          ["Tuition/yr", `$${uni.tuition.toLocaleString()}`],
          ["Rent/mo",    `$${uni.rent}`],
          ["Monthly (X)",`$${fin.monthlyExp}`],
          ["Hybrid hrs", `${fin.hrsHybridTotal} hrs/wk`],
        ].map(([l, v], i) => (
          <div key={i} className="border border-gray-100 bg-gray-50 p-2 text-center">
            <div
              className="text-sm font-bold"
              style={{ color: i === 3 ? hc : "#111827" }}
            >
              {v}
            </div>
            <div className="text-xs text-gray-400 mt-0.5">{l}</div>
          </div>
        ))}
      </div>

      {/* QoL + job prob + links */}
      <div className="flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center gap-2">
          <span
            className="inline-block w-2 h-2 rounded-full"
            style={{ background: fin.qolColor }}
          />
          <span style={{ color: fin.qolColor }}>QoL {fin.qolScore}</span>
          <span className="text-gray-400">·</span>
          <span>On-campus job: {fin.prob}%</span>
        </div>
        <span className="text-gray-400">View breakdown →</span>
      </div>
    </button>
  );
}

export default function ListScreen({
  results, displayed, scholarCount,
  fitFilter, setFitFilter, sortBy, setSortBy,
  degree, g4, gpa, scale, budget, transport,
  onSelect, onBack,
}) {
  const degreeLabel = ["cs","eng","mba","ds","health","social"].includes(degree)
    ? { cs:"CS/IT", eng:"Engineering", mba:"Business/MBA", ds:"Data Science/AI", health:"Healthcare", social:"Social Sciences" }[degree]
    : degree;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 px-6 py-3 sticky top-0 bg-white z-10">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="text-sm text-gray-500 hover:text-gray-900">← Back</button>
            <span className="text-gray-300">|</span>
            <span className="text-sm font-semibold text-gray-900">🎓 UniPathfinder</span>
          </div>
          <span className="text-xs text-gray-500">
            {results.length} matched · {degreeLabel} · GPA {gpa}/{scale}
          </span>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-6">
        {/* Summary row */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { n: results.length, label: "universities matched", sub: "by your GPA" },
            { n: scholarCount,   label: "scholarships available", sub: "you qualify for" },
            { n: results.filter(u => u.tuition <= budget).length, label: "within budget", sub: `≤ $${budget.toLocaleString()}/yr` },
          ].map((x, i) => (
            <div key={i} className="border border-gray-200 p-3 text-center">
              <div className="text-xl font-bold text-gray-900">{x.n}</div>
              <div className="text-xs font-medium text-gray-700">{x.label}</div>
              <div className="text-xs text-gray-400">{x.sub}</div>
            </div>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2 flex-wrap mb-4 border border-gray-200 p-3">
          <span className="text-xs font-semibold text-gray-600 mr-1">Filter:</span>
          {[["all","All"],["Safe","Safe"],["Likely","Likely"],["Competitive","Competitive"],["Reach","Reach"]].map(([v, l]) => (
            <button
              key={v}
              onClick={() => setFitFilter(v)}
              className={`px-2 py-1 text-xs font-medium border transition-colors ${
                fitFilter === v
                  ? "bg-gray-900 text-white border-gray-900"
                  : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
              }`}
            >
              {l}
            </button>
          ))}
          <div className="ml-auto flex items-center gap-2">
            <span className="text-xs font-semibold text-gray-600">Sort:</span>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="text-xs border border-gray-200 px-2 py-1 bg-white text-gray-700"
            >
              <option value="fit">GPA Fit + QoL</option>
              <option value="qol">Best QoL Score</option>
              <option value="hours">Fewest Work Hours</option>
              <option value="tuition">Lowest Tuition</option>
              <option value="ranking">Best Ranking</option>
              <option value="rent">Lowest Rent</option>
            </select>
          </div>
        </div>

        <p className="text-xs text-gray-500 mb-4">
          Tap any card for the full breakdown — 3 work scenarios, expense table, QoL index, links to apply.
        </p>

        {/* Cards */}
        <div className="flex flex-col gap-2">
          {displayed.map(u => (
            <ListCard
              key={u.id} uni={u}
              degreeId={degree} g4={g4} transport={transport}
              onClick={() => onSelect(u)}
            />
          ))}
          {displayed.length === 0 && (
            <div className="border border-gray-200 p-12 text-center">
              <div className="text-2xl mb-2">🔍</div>
              <div className="text-sm font-semibold text-gray-900">No matches for this filter</div>
              <div className="text-xs text-gray-500 mt-1">Try removing a filter above.</div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
