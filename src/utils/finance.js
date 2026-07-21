import { ON_CAMPUS_WAGE, OFF_CAMPUS_WAGE, FUEL_BY_STATE } from "../data/universities.js";

// Fixed monthly expenses
export const FOOD        = 300;
export const HEALTH_INS  = 100;
export const MISC        = 80;
export const RIDE_MO     = 80;  // 2 rides/wk x $10
export const CAR_PRICE   = 5500;
export const CAR_MONTHS  = 18;
export const CAR_AMORT   = Math.round(CAR_PRICE / CAR_MONTHS); // $306
export const CAR_INS     = 200; // under-25 first-time driver
export const SAVINGS_TGT = 400;
export const LOAN_YRS    = 3;
export const F1_MAX      = 20;  // F-1 visa on-campus max hrs/wk

// Weekly time budget
export const HRS_CLASS   = 9.5;
export const HRS_STUDY   = 9.5;
export const HRS_SLEEP   = 56;  // 8hr/day
export const HRS_FREE_BASE = 168 - HRS_CLASS - HRS_STUDY - HRS_SLEEP; // 93 hrs

export const SALARY_MAP = {
  cs:     { high: 8500, mid: 6800, low: 5500 },
  eng:    { high: 7800, mid: 6200, low: 5000 },
  mba:    { high: 7500, mid: 5800, low: 4800 },
  ds:     { high: 8200, mid: 6600, low: 5200 },
  health: { high: 7000, mid: 5500, low: 4500 },
  social: { high: 5000, mid: 4000, low: 3200 },
};

export const onWage   = s => ON_CAMPUS_WAGE[s]  || 12;
export const offWage  = s => OFF_CAMPUS_WAGE[s] || 11;
export const fuelCost = s => FUEL_BY_STATE[s]   || 52;
export const carMoCost = s => CAR_AMORT + CAR_INS + fuelCost(s);
export const jobProb  = r => r <= 30 ? 85 : r <= 80 ? 75 : r <= 150 ? 65 : 55;

export function calcFin(uni, degreeId, gpa4, transport) {
  const sc         = uni.scholarship;
  const qualifies  = gpa4 >= sc.minGPA4;
  const effTuition = qualifies ? Math.round(uni.tuition * (1 - sc.discount)) : uni.tuition;
  const annualSaved= qualifies ? Math.round(uni.tuition * sc.discount) : 0;
  const totalCost  = effTuition * 1.5; // 1.5 yr program avg

  const fuel       = fuelCost(uni.state);
  const transpo    = transport === "car" ? carMoCost(uni.state) : RIDE_MO;
  const monthlyExp = uni.rent + FOOD + HEALTH_INS + MISC + transpo;

  const onW  = onWage(uni.state);
  const offW = offWage(uni.state);
  const prob = jobProb(uni.ranking);
  const postGradMo = SALARY_MAP[degreeId]?.[uni.salaryTier] || 6000;

  // On-campus 20hr max income
  const onCampus20Mo = Math.round(onW * F1_MAX * 4.33);
  const netOnOnly    = Math.round(onCampus20Mo - monthlyExp);

  // Survival target = monthly expenses + $400 savings
  const surviveTgt = monthlyExp + SAVINGS_TGT;

  // Scenario A: on-campus only (capped)
  const hrsOnNeeded = Math.ceil(surviveTgt / (onW * 4.33));
  const onCampusCovers = hrsOnNeeded <= F1_MAX;

  // Scenario B: off-campus only
  const hrsOffSurvive = Math.ceil(surviveTgt / (offW * 4.33));
  const tuitionMoPay  = Math.round(totalCost / (LOAN_YRS * 12));
  const hrsOffTuition = Math.ceil((surviveTgt + tuitionMoPay) / (offW * 4.33));

  // Scenario C: hybrid (20hr on-campus + off-campus top-up)
  const hybridRemain        = Math.max(0, surviveTgt - onCampus20Mo);
  const hrsOffHybridSurvive = hybridRemain > 0 ? Math.ceil(hybridRemain / (offW * 4.33)) : 0;
  const hybridTuitionNeed   = Math.max(0, surviveTgt + tuitionMoPay - onCampus20Mo);
  const hrsOffHybridTuition = Math.ceil(hybridTuitionNeed / (offW * 4.33));
  const hrsHybridTotal      = F1_MAX + hrsOffHybridSurvive;
  const hrsHybridTuition    = F1_MAX + hrsOffHybridTuition;

  // Post-grad loan repayment
  const loanRepayMo = tuitionMoPay;
  const postGradNet = Math.round(postGradMo - monthlyExp - loanRepayMo);

  // Quality of Life Index
  const workHrsWk   = hrsHybridTotal;
  const personalHrs = Math.max(0, HRS_FREE_BASE - workHrsWk);
  const timeScore   = Math.max(0, Math.min(100, Math.round((personalHrs / 40) * 100)));
  const jobScore    = prob;
  const finScore    = Math.max(0, Math.min(100, Math.round(((netOnOnly + 400) / 800) * 100)));
  const socialScore = Math.max(0, Math.min(100, Math.round(((personalHrs - 10) / 30) * 100)));
  const qolScore    = Math.round(timeScore * 0.35 + jobScore * 0.25 + finScore * 0.25 + socialScore * 0.15);

  const qolLabel = qolScore >= 65
    ? "Balanced Student Life"
    : qolScore >= 40
    ? "Manageable with Trade-offs"
    : "High Stress — Reconsider";

  const qolColor = qolScore >= 65 ? "#16a34a" : qolScore >= 40 ? "#ca8a04" : "#dc2626";

  return {
    qualifies, effTuition, annualSaved, totalCost,
    fuel, transpo, monthlyExp, surviveTgt,
    onW, offW, prob, onCampus20Mo, netOnOnly,
    onCampusCovers, hrsOnNeeded,
    hrsOffSurvive, hrsOffTuition, tuitionMoPay,
    hrsOffHybridSurvive, hrsOffHybridTuition,
    hrsHybridTotal, hrsHybridTuition,
    loanRepayMo, postGradMo, postGradNet,
    personalHrs, workHrsWk,
    qolScore, qolLabel, qolColor,
    timeScore, jobScore, finScore, socialScore,
  };
}

export const ACCEPT_RANK = { Safe: 0, Likely: 1, Competitive: 2, Reach: 3 };

export function sortUniversities(list, degreeId, gpa4, transport, sortBy) {
  return [...list].sort((a, b) => {
    if (sortBy === "fit") {
      const fd = ACCEPT_RANK[a.acceptLabel] - ACCEPT_RANK[b.acceptLabel];
      if (fd !== 0) return fd;
      const fa = calcFin(a, degreeId, gpa4, transport);
      const fb = calcFin(b, degreeId, gpa4, transport);
      if (fa.qualifies !== fb.qualifies) return fa.qualifies ? -1 : 1;
      return fb.qolScore - fa.qolScore;
    }
    if (sortBy === "qol") {
      return calcFin(b, degreeId, gpa4, transport).qolScore
           - calcFin(a, degreeId, gpa4, transport).qolScore;
    }
    if (sortBy === "hours") {
      return calcFin(a, degreeId, gpa4, transport).hrsHybridTotal
           - calcFin(b, degreeId, gpa4, transport).hrsHybridTotal;
    }
    if (sortBy === "tuition") return a.tuition - b.tuition;
    if (sortBy === "ranking") return a.ranking - b.ranking;
    if (sortBy === "rent")    return a.rent - b.rent;
    return 0;
  });
}

export const hrColor = h => h <= 25 ? "#16a34a" : h <= 40 ? "#ca8a04" : "#dc2626";
export const hrLabel = h => h <= 25 ? "Manageable" : h <= 40 ? "Demanding" : "Very Heavy";
