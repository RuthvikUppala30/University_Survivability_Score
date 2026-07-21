import { useState } from "react";
import { UNIVERSITIES } from "./data/universities.js";
import { calcFin, sortUniversities, ACCEPT_RANK } from "./utils/finance.js";
import SetupScreen from "./components/SetupScreen.jsx";
import ListScreen from "./components/ListScreen.jsx";
import DetailPage from "./components/DetailPage.jsx";

export const DEGREE_FIELDS = [
  { id: "cs",     label: "Computer Science / IT",        emoji: "💻" },
  { id: "eng",    label: "Engineering (EE, ME, Civil)",  emoji: "⚙️" },
  { id: "mba",    label: "Business / MBA",               emoji: "📊" },
  { id: "ds",     label: "Data Science / AI",            emoji: "🤖" },
  { id: "health", label: "Healthcare / Biomedical",      emoji: "🧬" },
  { id: "social", label: "Social Sciences / Humanities", emoji: "🌍" },
];

export default function App() {
  const [screen,    setScreen]    = useState("setup");
  const [degree,    setDegree]    = useState(null);
  const [scale,     setScale]     = useState("4");
  const [gpa,       setGpa]       = useState("");
  const [budget,    setBudget]    = useState(30000);
  const [transport, setTransport] = useState("rides");
  const [results,   setResults]   = useState([]);
  const [selected,  setSelected]  = useState(null);
  const [sortBy,    setSortBy]    = useState("fit");
  const [fitFilter, setFitFilter] = useState("all");

  const gpaAs4 = () => {
    const n = parseFloat(gpa);
    if (!n) return 0;
    return scale === "10" ? (n / 10) * 4 : n;
  };
  const g4 = gpaAs4();

  const handleSearch = () => {
    const matched = UNIVERSITIES.filter(u => g4 >= u.minGPA4);
    setResults(matched);
    setScreen("list");
  };

  const getDisplay = () => {
    let r = fitFilter === "all"
      ? [...results]
      : results.filter(u => u.acceptLabel === fitFilter);
    return sortUniversities(r, degree, g4, transport, sortBy);
  };

  const scholarCount = results.filter(u => g4 >= u.scholarship.minGPA4).length;

  const sharedProps = { degree, g4, gpa, scale, budget, transport };

  if (screen === "detail" && selected) return (
    <DetailPage
      uni={selected}
      {...sharedProps}
      onBack={() => setScreen("list")}
    />
  );

  if (screen === "list") return (
    <ListScreen
      results={results}
      displayed={getDisplay()}
      scholarCount={scholarCount}
      fitFilter={fitFilter}
      setFitFilter={setFitFilter}
      sortBy={sortBy}
      setSortBy={setSortBy}
      onSelect={u => { setSelected(u); setScreen("detail"); }}
      onBack={() => setScreen("setup")}
      {...sharedProps}
    />
  );

  return (
    <SetupScreen
      degree={degree} setDegree={setDegree}
      scale={scale} setScale={setScale}
      gpa={gpa} setGpa={setGpa}
      g4={g4}
      budget={budget} setBudget={setBudget}
      transport={transport} setTransport={setTransport}
      onSearch={handleSearch}
    />
  );
}
