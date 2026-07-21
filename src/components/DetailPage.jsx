import { useState } from "react";
import {
  calcFin, hrColor, hrLabel,
  CAR_AMORT, CAR_INS, CAR_PRICE, CAR_MONTHS,
  FOOD, HEALTH_INS, MISC, RIDE_MO, SAVINGS_TGT, LOAN_YRS, F1_MAX
} from "../utils/finance.js";

const ACCEPT_CFG = {
  Safe:        { color: "#15803d", bg: "#f0fdf4", border: "#bbf7d0" },
  Likely:      { color: "#1d4ed8", bg: "#eff6ff", border: "#bfdbfe" },
  Competitive: { color: "#c2410c", bg: "#fff7ed", border: "#fed7aa" },
  Reach:       { color: "#7e22ce", bg: "#faf5ff", border: "#e9d5ff" },
};

function HoursBar({ label, hrs, cap, sub, wage }) {
  const pct    = Math.min((hrs / 60) * 100, 100);
  const capPct = cap ? (cap / 60) * 100 : null;
  const hc     = hrColor(hrs);

  return (
    <div className="mb-4">
      <div className="flex items-end justify-between mb-1.5">
        <div>
          <div className="text-xs font-semibold text-gray-700">{label}</div>
          {wage && <div className="text-xs text-gray-400">{wage}</div>}
        </div>
        <div className="text-right">
          <span className="text-2xl font-black" style={{ color: hc }}>{hrs}</span>
          <span className="text-xs text-gray-500"> hrs/wk</span>
          <div className="text-xs font-semibold" style={{ color: hc }}>{hrLabel(hrs)}</div>
        </div>
      </div>
      <div className="h-2 bg-gray-100 relative overflow-hidden">
        <div
          className="h-full absolute left-0 top-0"
          style={{ width: `${pct}%`, background: hc }}
        />
        {capPct !== null && (
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-blue-600"
            style={{ left: `${capPct}%` }}
          />
        )}
      </div>
      {cap && hrs > cap && (
        <div className="text-xs font-semibold text-red-600 mt-1">
          ⚠ Exceeds F-1 visa limit of {cap} hrs/wk on-campus
        </div>
      )}
      {cap && hrs <= cap && (
        <div className="text-xs text-blue-600 mt-1">│ F-1 on-campus limit: {cap} hrs/wk</div>
      )}
      {sub && <div className="text-xs text-gray-500 mt-1">{sub}</div>}
    </div>
  );
}

function ScenarioBox({ title, emoji, border, children, note }) {
  return (
    <div className="border p-4 mb-4" style={{ borderColor: border }}>
      <div className="text-sm font-bold text-gray-900 mb-3">{emoji} {title}</div>
      {children}
      {note && (
        <div className="mt-3 p-2 bg-gray-50 border border-gray-100 text-xs text-gray-600 leading-relaxed">
          {note}
        </div>
      )}
    </div>
  );
}

function StatBox({ label, value, sub, valueColor }) {
  return (
    <div className="border border-gray-200 p-3 text-center">
      <div className="text-base font-bold" style={{ color: valueColor || "#111827" }}>{value}</div>
      {sub && <div className="text-xs text-gray-400 mt-0.5">{sub}</div>}
      <div className="text-xs text-gray-500 mt-1">{label}</div>
    </div>
  );
}

function QoLRow({ label, score, tip }) {
  const color = score >= 65 ? "#16a34a" : score >= 40 ? "#ca8a04" : "#dc2626";
  return (
    <div className="mb-2">
      <div className="flex justify-between text-xs mb-1">
        <span className="text-gray-600">{label}</span>
        <span className="font-bold" style={{ color }}>{score}</span>
      </div>
      <div className="h-1.5 bg-gray-100">
        <div
          className="h-full"
          style={{ width: `${Math.min(score, 100)}%`, background: color }}
        />
      </div>
      <div className="text-xs text-gray-400 mt-0.5">{tip}</div>
    </div>
  );
}

export default function DetailPage({ uni, degree, g4, gpa, scale, budget, transport, onBack }) {
  const [showExpenses, setShowExpenses] = useState(false);
  const fin = calcFin(uni, degree, g4, transport);
  const ac  = ACCEPT_CFG[uni.acceptLabel] || ACCEPT_CFG.Likely;

  const fuel      = fin.fuel;
  const transpoMo = fin.transpo;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 px-6 py-3 sticky top-0 bg-white z-10">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <button onClick={onBack} className="text-sm text-gray-500 hover:text-gray-900">
            ← Back to list
          </button>
          <span className="text-xs text-gray-500">GPA {gpa}/{scale}</span>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-6 space-y-5">

        {/* Scholarship banner */}
        {fin.qualifies && (
          <div className="border border-blue-200 bg-blue-50 px-4 py-3 flex items-center justify-between flex-wrap gap-2">
            <span className="text-sm font-semibold text-blue-800">
              🎓 {uni.scholarship.label}
            </span>
            <span className="text-xs text-blue-600 font-medium">
              {uni.scholarship.amount} — saves ${fin.annualSaved.toLocaleString()}/yr
            </span>
          </div>
        )}

        {/* University header */}
        <div className="border border-gray-200 p-4">
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="flex-1">
              <h1 className="text-lg font-bold text-gray-900">{uni.name}</h1>
              <div className="text-sm text-gray-500 mt-1">
                📍 {uni.city}, {uni.state}
                {uni.ranking && ` · Rank #${uni.ranking}`}
                {uni.intlPct && ` · ${uni.intlPct}% international students`}
              </div>
              {uni.deadline && (
                <div className="text-xs text-gray-400 mt-0.5">
                  Application deadline: <strong>{uni.deadline}</strong>
                  {uni.greRequired && " · GRE required"}
                  {uni.toeflMin && ` · TOEFL min ${uni.toeflMin}`}
                </div>
              )}
            </div>
            <span
              className="text-xs font-semibold px-2 py-1 border shrink-0"
              style={{ color: ac.color, background: ac.bg, borderColor: ac.border }}
            >
              {uni.acceptLabel}
            </span>
          </div>

          {/* Cost stats */}
          <div className="grid grid-cols-4 gap-1 mb-4">
            {[
              ["Listed tuition",    `$${uni.tuition.toLocaleString()}`],
              ["After scholarship", fin.qualifies ? `$${fin.effTuition.toLocaleString()}` : "—"],
              ["City rent/mo",      `$${uni.rent.toLocaleString()}`],
              ["Total program est.", `$${fin.totalCost.toLocaleString()}`],
            ].map(([l, v], i) => (
              <div key={i} className={`p-2 text-center border ${i === 1 && fin.qualifies ? "border-blue-200 bg-blue-50" : "border-gray-100 bg-gray-50"}`}>
                <div className={`text-sm font-bold ${i === 1 && fin.qualifies ? "text-blue-700" : "text-gray-900"}`}>{v}</div>
                <div className="text-xs text-gray-400 mt-0.5">{l}</div>
              </div>
            ))}
          </div>

          {/* Wages */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            <div className="border border-gray-200 p-3">
              <div className="text-xs font-semibold text-gray-500 mb-1">🏫 On-Campus Wage ({uni.state})</div>
              <div className="text-2xl font-black text-gray-900">${fin.onW}<span className="text-sm font-normal text-gray-500">/hr</span></div>
              <div className="text-xs text-gray-500">Max {F1_MAX} hrs/wk — F-1 visa rule</div>
              <div className="text-xs font-semibold text-gray-700 mt-1">${fin.onCampus20Mo}/mo max earnings</div>
            </div>
            <div className="border border-gray-200 p-3">
              <div className="text-xs font-semibold text-gray-500 mb-1">🏪 Off-Campus Wage ({uni.state})</div>
              <div className="text-2xl font-black text-gray-900">${fin.offW}<span className="text-sm font-normal text-gray-500">/hr</span></div>
              <div className="text-xs text-gray-500">Regional avg · no hrs cap off-campus</div>
              <div className="text-xs font-semibold text-gray-700 mt-1">On-campus job chance: {fin.prob}%</div>
            </div>
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap gap-2">
            {[
              { label: "University Website", url: uni.website },
              { label: "Apply Now", url: uni.applyUrl },
              { label: "Intl. Student Office", url: uni.intlOffice },
              { label: "Housing Portal", url: uni.housingUrl },
            ].filter(l => l.url).map((l, i) => (
              <a
                key={i}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium px-2 py-1 border border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-500 transition-colors"
              >
                {l.label} ↗
              </a>
            ))}
          </div>
        </div>

        {/* QoL Index */}
        <div
          className="border p-4"
          style={{ borderColor: fin.qolColor + "66" }}
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5">Quality of Life Index</div>
              <div className="text-sm font-bold" style={{ color: fin.qolColor }}>{fin.qolLabel}</div>
            </div>
            <div
              className="w-12 h-12 flex items-center justify-center border-2 text-white text-base font-black"
              style={{ background: fin.qolColor, borderColor: fin.qolColor }}
            >
              {fin.qolScore}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-6">
            <QoLRow label="Work-Life Balance" score={fin.timeScore} tip={`${fin.personalHrs} hrs/wk personal time`} />
            <QoLRow label="Job Security" score={fin.jobScore} tip={`${fin.prob}% on-campus probability`} />
            <QoLRow label="Financial Ease" score={fin.finScore} tip={`Net $${fin.netOnOnly}/mo if hired`} />
            <QoLRow label="Social Time" score={fin.socialScore} tip="Based on available personal hours" />
          </div>
        </div>

        {/* Expense breakdown (toggle) */}
        <div className="border border-gray-200">
          <button
            onClick={() => setShowExpenses(!showExpenses)}
            className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-50"
          >
            <span>📋 Monthly Expense Breakdown</span>
            <span className="text-gray-400">{showExpenses ? "▲ Hide" : "▼ Show"}</span>
          </button>
          {showExpenses && (
            <div className="px-4 pb-4 border-t border-gray-100">
              <table className="w-full text-xs mt-3">
                <tbody>
                  {[
                    ["Rent",           `$${uni.rent}`],
                    ["Food & Groceries", "$300"],
                    ["Health Insurance", "$100"],
                    transport === "car"
                      ? [`🚗 Car (amort $${CAR_AMORT} + ins $${CAR_INS} + fuel $${fuel})`, `$${transpoMo}`]
                      : ["🚕 Rides to stores (2×/wk × $10)", `$${RIDE_MO}`],
                    ["Miscellaneous",   "$80"],
                    ["── Monthly Total (X)", `$${fin.monthlyExp}`, true],
                    ["+ $400 savings buffer", "+$400", false, "#16a34a"],
                    ["── Survival Target", `$${fin.surviveTgt}`, true],
                  ].map(([l, v, bold, color], i) => (
                    <tr key={i} className={i < 7 ? "border-b border-gray-100" : ""}>
                      <td className={`py-1.5 ${bold ? "font-bold" : ""}`} style={{ color: color || "#374151" }}>{l}</td>
                      <td className={`py-1.5 text-right font-semibold ${bold ? "font-bold" : ""}`} style={{ color: color || "#111827" }}>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {transport === "car" && (
                <div className="mt-3 p-3 bg-amber-50 border border-amber-200">
                  <div className="text-xs font-semibold text-amber-800 mb-1.5">🚗 Car Cost Breakdown — {uni.state}</div>
                  {[
                    [`Used car ($${CAR_PRICE.toLocaleString()}) ÷ ${CAR_MONTHS} months`, `$${CAR_AMORT}/mo`],
                    ["Car insurance (under-25, first-time driver)", `$${CAR_INS}/mo`],
                    [`Fuel (state avg, ~40 mi/wk in ${uni.state})`, `$${fuel}/mo`],
                    ["Total car cost", `$${transpoMo}/mo`],
                  ].map(([l, v], i, a) => (
                    <div key={i} className={`flex justify-between text-xs py-1 ${i < a.length - 1 ? "border-b border-amber-100" : "font-bold text-amber-900"}`}>
                      <span>{l}</span><span>{v}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* On-campus job result banner */}
        <div className="bg-gray-900 text-white p-4">
          <div className="text-xs text-gray-400 mb-3 uppercase tracking-wide">If you land an on-campus job (20 hrs/wk)</div>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-gray-400">Monthly income</div>
              <div className="text-lg font-black">${fin.onCampus20Mo}/mo</div>
            </div>
            <div className="text-gray-600 text-xl">→</div>
            <div className="text-right">
              <div className="text-xs text-gray-400">Net after all expenses (Y)</div>
              <div
                className="text-3xl font-black"
                style={{ color: fin.netOnOnly >= 0 ? "#4ade80" : "#f87171" }}
              >
                {fin.netOnOnly >= 0 ? "+" : ""}${fin.netOnOnly}/mo
              </div>
            </div>
          </div>
          {fin.netOnOnly < 0 && (
            <div className="text-xs text-red-300 mt-2">⚠ On-campus job alone doesn't cover expenses — off-campus supplement needed</div>
          )}
          {fin.netOnOnly >= SAVINGS_TGT && (
            <div className="text-xs text-green-300 mt-2">✓ On-campus covers all expenses + ${SAVINGS_TGT} savings target</div>
          )}
        </div>

        {/* Work Scenarios */}
        <ScenarioBox
          title="Scenario A — On-Campus Only (F-1 visa max 20 hrs/wk)"
          emoji="🏫" border="#bfdbfe"
          note={fin.netOnOnly >= SAVINGS_TGT
            ? `On-campus job (${F1_MAX} hrs/wk) fully meets your survival target of $${fin.surviveTgt}/mo. No off-campus work needed.`
            : `On-campus alone falls short. Working ${F1_MAX} hrs/wk on-campus earns $${fin.onCampus20Mo}/mo, leaving you $${Math.abs(fin.netOnOnly)}/mo short. Off-campus work needed.`}
        >
          <HoursBar
            label={`Work ${F1_MAX} hrs/wk on-campus @ $${fin.onW}/hr`}
            hrs={F1_MAX}
            cap={F1_MAX}
            wage={`$${fin.onW}/hr · Earns $${fin.onCampus20Mo}/mo`}
            sub={fin.netOnOnly >= SAVINGS_TGT
              ? `✓ Covers expenses ($${fin.monthlyExp}) + $${SAVINGS_TGT} savings = $${fin.surviveTgt}/mo target`
              : `Earns $${fin.onCampus20Mo}/mo — $${Math.abs(fin.netOnOnly)}/mo short of $${fin.surviveTgt} target`}
          />
        </ScenarioBox>

        <ScenarioBox
          title="Scenario B — Off-Campus Only (No On-Campus Job)"
          emoji="🏪" border="#bbf7d0"
          note={`At $${fin.offW}/hr, you need ${fin.hrsOffSurvive} hrs/wk to survive, and ${fin.hrsOffTuition} hrs/wk to also self-fund your tuition of $${fin.effTuition.toLocaleString()}/yr over ${LOAN_YRS} years.`}
        >
          <HoursBar
            label="To cover expenses + $400 savings"
            hrs={fin.hrsOffSurvive}
            wage={`$${fin.offW}/hr off-campus`}
            sub={`$${fin.offW} × ${fin.hrsOffSurvive} hrs × 4.33 wks = $${Math.round(fin.offW * fin.hrsOffSurvive * 4.33)}/mo — meets $${fin.surviveTgt}/mo target`}
          />
          <HoursBar
            label={`To also self-fund tuition ($${fin.effTuition.toLocaleString()}/yr) in ${LOAN_YRS} years`}
            hrs={fin.hrsOffTuition}
            wage={`$${fin.offW}/hr · +$${fin.tuitionMoPay}/mo tuition payment`}
            sub={`Adds $${fin.tuitionMoPay}/mo tuition cost on top of $${fin.surviveTgt}/mo survival target`}
          />
        </ScenarioBox>

        <ScenarioBox
          title="Scenario C — Hybrid (On-Campus 20hr + Off-Campus Top-up)"
          emoji="⚖️" border="#e9d5ff"
          note={`Most realistic for F-1 students. Work ${F1_MAX}hr on-campus + ${fin.hrsOffHybridSurvive}hr off-campus to survive. Add ${fin.hrsOffHybridTuition - fin.hrsOffHybridSurvive} more off-campus hrs to also self-fund tuition.`}
        >
          <HoursBar
            label={`To survive: ${F1_MAX}hr on-campus + off-campus top-up`}
            hrs={fin.hrsHybridTotal}
            wage={`On: $${fin.onW}/hr · Off: $${fin.offW}/hr`}
            sub={`${F1_MAX}hr on ($${fin.onCampus20Mo}/mo) + ${fin.hrsOffHybridSurvive}hr off ($${Math.round(fin.offW * fin.hrsOffHybridSurvive * 4.33)}/mo) = meets survival target`}
          />
          <HoursBar
            label={`To also self-fund tuition in ${LOAN_YRS} years`}
            hrs={fin.hrsHybridTuition}
            wage={`Off-campus @ $${fin.offW}/hr for tuition portion`}
            sub={`${F1_MAX}hr on + ${fin.hrsOffHybridTuition}hr off — covers tuition at $${fin.tuitionMoPay}/mo`}
          />
        </ScenarioBox>

        {/* Post-grad */}
        <div className="border border-gray-200 p-4">
          <div className="text-sm font-bold text-gray-900 mb-3">🎓 Post-Graduation Snapshot (Loan Path)</div>
          <div className="grid grid-cols-3 gap-2 mb-3">
            <StatBox label="Avg monthly salary" value={`$${fin.postGradMo.toLocaleString()}`} sub={`${uni.salaryTier} market`} />
            <StatBox label="Loan repayment/mo" value={`$${fin.loanRepayMo}`} sub={`over ${LOAN_YRS} years`} valueColor="#dc2626" />
            <StatBox
              label="Net after repayment"
              value={`$${fin.postGradNet}/mo`}
              sub={fin.postGradNet >= SAVINGS_TGT ? "✓ Healthy" : "⚠ Tight"}
              valueColor={fin.postGradNet >= SAVINGS_TGT ? "#16a34a" : "#dc2626"}
            />
          </div>
          <p className="text-xs text-gray-500">
            Loan = full scholarship-adjusted tuition (${fin.totalCost.toLocaleString()}) repaid over {LOAN_YRS} years post-graduation.
            {fin.postGradNet >= SAVINGS_TGT
              ? ` Leaves $${fin.postGradNet}/mo after all post-grad expenses.`
              : ` Post-grad cashflow is tight — scholarships or lower-cost programs recommended.`}
          </p>
        </div>

        {/* Footer links */}
        <div className="border border-gray-200 p-4">
          <div className="text-xs font-semibold text-gray-700 mb-2">Useful links for {uni.name}</div>
          <div className="flex flex-wrap gap-2">
            {[
              { label: `${uni.name} Website`, url: uni.website },
              { label: "Graduate Admissions", url: uni.applyUrl },
              { label: "International Student Office", url: uni.intlOffice },
              { label: "Student Housing Portal", url: uni.housingUrl },
            ].filter(l => l.url).map((l, i) => (
              <a
                key={i}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-blue-600 underline hover:text-blue-800"
              >
                {l.label} ↗
              </a>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-3">
            All financial figures are estimates. Verify exact costs directly with the university's international student office.
          </p>
        </div>
      </main>
    </div>
  );
}
