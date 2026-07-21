import { DEGREE_FIELDS } from "../App.jsx";
import { CAR_AMORT, CAR_INS, RIDE_MO } from "../utils/finance.js";

export default function SetupScreen({
  degree, setDegree, scale, setScale, gpa, setGpa,
  g4, budget, setBudget, transport, setTransport, onSearch,
}) {
  const canSearch = degree && gpa && parseFloat(gpa) > 0;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 px-6 py-4">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <span className="text-2xl">🎓</span>
          <div>
            <h1 className="text-lg font-bold text-gray-900">UniPathfinder</h1>
            <p className="text-xs text-gray-500">Financial-first university matching for international master's students</p>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-8">
        {/* Hero */}
        <div className="mb-8 p-6 border border-gray-200 bg-gray-50">
          <h2 className="text-xl font-bold text-gray-900 mb-2">Find universities you can afford to live in</h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            Not just admitted to. We calculate rent, food, fuel, insurance, work hours, and loan repayment
            for every university — so you know the full picture before you apply.
          </p>
        </div>

        {/* Degree Field */}
        <section className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            1. What are you studying?
          </label>
          <div className="grid grid-cols-2 gap-2">
            {DEGREE_FIELDS.map(d => (
              <button
                key={d.id}
                onClick={() => setDegree(d.id)}
                className={`p-3 border text-left transition-colors ${
                  degree === d.id
                    ? "border-gray-900 bg-gray-900 text-white"
                    : "border-gray-200 bg-white text-gray-700 hover:border-gray-400"
                }`}
              >
                <span className="text-lg block mb-1">{d.emoji}</span>
                <span className="text-xs font-medium">{d.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* GPA */}
        <section className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            2. What is your GPA?
          </label>
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex border border-gray-200 overflow-hidden">
              {["4", "10"].map(s => (
                <button
                  key={s}
                  onClick={() => { setScale(s); setGpa(""); }}
                  className={`px-4 py-2 text-sm font-semibold transition-colors ${
                    scale === s
                      ? "bg-gray-900 text-white"
                      : "bg-white text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  / {s}.0 scale
                </button>
              ))}
            </div>
            <input
              type="number"
              value={gpa}
              onChange={e => setGpa(e.target.value)}
              placeholder={scale === "4" ? "e.g. 3.5" : "e.g. 8.2"}
              max={parseFloat(scale)}
              min={0}
              step={0.1}
              className="w-28 px-3 py-2 border border-gray-200 text-base font-semibold text-gray-900 focus:outline-none focus:border-gray-900"
            />
            {gpa && (
              <span className="text-sm text-gray-500">
                = <strong className="text-gray-900">{g4.toFixed(2)}</strong> / 4.0
              </span>
            )}
          </div>
        </section>

        {/* Budget */}
        <section className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            3. Max annual tuition budget:{" "}
            <span className="text-gray-900">${budget.toLocaleString()}</span>
          </label>
          <input
            type="range" min={10000} max={65000} step={1000}
            value={budget} onChange={e => setBudget(Number(e.target.value))}
            className="w-full accent-gray-900"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>$10,000</span><span>$65,000</span>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Universities over your budget are still shown but flagged. Scholarship savings are applied automatically.
          </p>
        </section>

        {/* Transport */}
        <section className="mb-8">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            4. How will you get around?
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[
              {
                id: "rides", emoji: "🚕", title: "Ride-share",
                lines: [`Flat $${RIDE_MO}/mo`, "2 rides/week × $10", "No car, no insurance needed"],
              },
              {
                id: "car", emoji: "🚗", title: "Own a car",
                lines: ["$5,500 used car (18-month amort)", "$200/mo insurance (under-25)", "Fuel cost varies by state"],
              },
            ].map(t => (
              <button
                key={t.id}
                onClick={() => setTransport(t.id)}
                className={`p-3 border text-left transition-colors ${
                  transport === t.id
                    ? "border-gray-900 bg-gray-900 text-white"
                    : "border-gray-200 bg-white hover:border-gray-400"
                }`}
              >
                <span className="text-xl block mb-2">{t.emoji}</span>
                <span className={`text-sm font-bold block mb-1 ${transport === t.id ? "text-white" : "text-gray-900"}`}>{t.title}</span>
                {t.lines.map((l, i) => (
                  <span key={i} className={`text-xs block leading-relaxed ${transport === t.id ? "text-gray-300" : "text-gray-500"}`}>{l}</span>
                ))}
              </button>
            ))}
          </div>
        </section>

        <button
          disabled={!canSearch}
          onClick={onSearch}
          className={`w-full py-3 text-sm font-bold transition-colors ${
            canSearch
              ? "bg-gray-900 text-white hover:bg-gray-700"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
          }`}
        >
          Find My Universities →
        </button>

        {/* Info boxes */}
        <div className="mt-8 grid grid-cols-3 gap-3">
          {[
            { icon: "📊", label: "110+ universities", sub: "with real cost data" },
            { icon: "🎓", label: "Scholarship data", sub: "per university" },
            { icon: "⏱", label: "3 work scenarios", sub: "on/off campus & hybrid" },
          ].map((x, i) => (
            <div key={i} className="p-3 border border-gray-200 text-center">
              <div className="text-xl mb-1">{x.icon}</div>
              <div className="text-xs font-semibold text-gray-900">{x.label}</div>
              <div className="text-xs text-gray-500">{x.sub}</div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
