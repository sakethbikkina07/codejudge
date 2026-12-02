
import { useState } from "react";
import {
  Search,
  Grid2X2,
  List,
  ClipboardCheck,
  ChevronRight,
  ArrowLeft
} from "lucide-react";

const categories = [
  "All",
  "Aptitude",
  "CRT Topic wise",
  "Coding",
  "Vocabulary",
  "Competitive Coding",
  "Screening Test",
  "Company Specific"
];

const assessments = [
  { title: "Quant Topicwise", category: "Aptitude", count: 38 },
  { title: "CRT_Quant_TopicWise", category: "CRT Topic wise", count: 38 },
  { title: "CRT_Reasoning_TopicWise", category: "CRT Topic wise", count: 38 },
  { title: "CRT_Verbal_TopicWise", category: "CRT Topic wise", count: 28 },
  { title: "CRT_Verbal_MockTests", category: "CRT Topic wise", count: 20 },
  { title: "Lab Practice", category: "Coding", count: 15 },
  { title: "TPC Verbal Ability", category: "Vocabulary", count: 25 },
  { title: "TPC Arithmetic & Reasoning", category: "Aptitude", count: 30 },
  { title: "Competitive Programming", category: "Competitive Coding", count: 20 },
  { title: "Company Mock Test", category: "Company Specific", count: 15 },
  { title: "Placement Screening", category: "Screening Test", count: 25 }
];

// Quantitative Aptitude topic names
const quantNames = [
  "D24-07 (Numbers)",
  "Chain Rule",
  "Boats and Streams",
  "Problem on Train",
  "Height and Distance",
  "Simple Interest",
  "Profit and Loss",
  "Time and Work",
  "Averages",
  "Percentages",
  "Ratio and Proportion",
  "Partnership",
  "Compound Interest",
  "Problems on Ages",
  "Time and Distance",
  "Pipes and Cisterns",
  "Mixtures and Allegations",
  "HCF and LCM",
  "Simplification",
  "Number Series",
  "Data Interpretation",
  "Probability",
  "Permutations and Combinations",
  "Mensuration",
  "Algebra",
  "Geometry",
  "Surds and Indices",
  "Decimal Fractions",
  "Square Roots",
  "Problems on Numbers",
  "Races and Games",
  "Clocks",
  "Calendars",
  "Logarithms",
  "Work and Wages",
  "Problems on Trains",
  "Partnership - Advanced",
  "Boats and Streams - Advanced"
];

function getIndividualAssessments(item) {
  if (item.title === "Quant Topicwise") {
    return quantNames.map((name, index) => ({
      title: name,
      marks: index === 4 ? 17 : 20,
      duration: 40
    }));
  }

  return Array.from({ length: item.count }, (_, index) => ({
    title: `${item.title} - Topic ${index + 1}`,
    marks: 20,
    duration: 40
  }));
}

export function Assessment() {
  const [search, setSearch] = useState("");
  const [active, setActive] = useState("All");
  const [view, setView] = useState("grid");
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [detailSearch, setDetailSearch] = useState("");

  const filtered = assessments.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      active === "All" || item.category === active;

    return matchesSearch && matchesCategory;
  });

  const counts = categories.map((category) => ({
    name: category,
    count:
      category === "All"
        ? assessments.length
        : assessments.filter((a) => a.category === category).length
  }));

  const individualAssessments = selectedAssessment
    ? getIndividualAssessments(selectedAssessment).filter((item) =>
        item.title.toLowerCase().includes(detailSearch.toLowerCase())
      )
    : [];

  return (
    <div className="min-h-screen bg-[#f7f9ff] p-4 text-[#111d49] transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100 sm:p-6 lg:p-8">

      {!selectedAssessment ? (
        <>
          {/* Main Heading */}
          <div className="mb-7 text-center">
            <h1 className="text-2xl font-bold text-[#111d49] dark:text-slate-100 sm:text-3xl">
              Assessments
            </h1>
            <p className="mt-2 text-sm text-[#7085ac] dark:text-slate-400">
              Test your knowledge and improve your skills.
            </p>
          </div>

          {/* Search */}
          <div className="mx-auto mb-6 max-w-3xl">
            <div className="flex items-center gap-3 rounded-2xl border border-[#e1e8f8] bg-white px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <Search className="text-[#7085ac] dark:text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Search assessments..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-transparent text-sm text-[#111d49] outline-none dark:text-slate-100 dark:placeholder:text-slate-500"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="mb-6 flex flex-wrap justify-center gap-2">
            {counts.map((category) => (
              <button
                key={category.name}
                onClick={() => setActive(category.name)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                  active === category.name
                    ? "border-indigo-600 bg-indigo-600 text-white shadow-md"
                    : "border-[#e1e8f8] bg-white text-[#526b96] hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
                }`}
              >
                {category.name}
                <span
                  className={`ml-2 rounded-full px-2 py-0.5 text-xs ${
                    active === category.name
                      ? "bg-white/20"
                      : "bg-[#eef2ff] dark:bg-slate-800"
                  }`}
                >
                  {category.count}
                </span>
              </button>
            ))}
          </div>

          {/* View Toggle */}
          <div className="mb-6 flex justify-end">
            <div className="flex rounded-xl border border-[#e1e8f8] bg-white p-1 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <button
                onClick={() => setView("grid")}
                className={`rounded-lg p-2 ${
                  view === "grid"
                    ? "bg-indigo-600 text-white"
                    : "text-[#7085ac] dark:text-slate-400"
                }`}
              >
                <Grid2X2 size={19} />
              </button>

              <button
                onClick={() => setView("list")}
                className={`rounded-lg p-2 ${
                  view === "list"
                    ? "bg-indigo-600 text-white"
                    : "text-[#7085ac] dark:text-slate-400"
                }`}
              >
                <List size={19} />
              </button>
            </div>
          </div>

          {/* Assessment Cards */}
          <div
            className={
              view === "grid"
                ? "grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4"
                : "flex flex-col gap-4"
            }
          >
            {filtered.map((item) => (
              <div
                key={item.title}
                className={`rounded-2xl border border-[#e1e8f8] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 ${
                  view === "list"
                    ? "flex flex-wrap items-center justify-between gap-4"
                    : ""
                }`}
              >
                <div>
                  <span className="inline-block rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600 dark:border-indigo-900/50 dark:bg-indigo-900/30 dark:text-indigo-400">
                    {item.category}
                  </span>

                  <h2 className="mt-4 text-lg font-bold text-[#111d49] dark:text-slate-100">
                    {item.title}
                  </h2>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-[#edf0f8] pt-4 dark:border-slate-800">
                  <span className="rounded-full border border-[#e1e8f8] px-3 py-1.5 text-xs text-[#526b96] dark:border-slate-700 dark:text-slate-400">
                    {item.count} assessments
                  </span>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedAssessment(item);
                      setDetailSearch("");
                    }}
                    className="flex items-center gap-1 font-semibold text-indigo-600 transition hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300"
                  >
                    Open
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="py-16 text-center">
              <ClipboardCheck
                size={45}
                className="mx-auto mb-3 text-indigo-300"
              />
              <h2 className="text-lg font-semibold text-[#111d49] dark:text-slate-100">
                No assessments found
              </h2>
              <p className="mt-2 text-sm text-[#7085ac] dark:text-slate-400">
                Try another search or category.
              </p>
            </div>
          )}
        </>
      ) : (
        <>
          {/* Individual Assessment Page */}
          <button
            onClick={() => {
              setSelectedAssessment(null);
              setDetailSearch("");
            }}
            className="mb-6 flex items-center gap-2 font-semibold text-indigo-600 transition hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            <ArrowLeft size={19} />
            Back to Assessments
          </button>

          {/* Heading */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-[#111d49] dark:text-slate-100">
              {selectedAssessment.title}
            </h1>

            <p className="mt-2 max-w-2xl text-[#526b96] dark:text-slate-400">
              {selectedAssessment.title === "Quant Topicwise"
                ? "Quantitative Aptitude Questions and Answers contains concepts and topics such as averages, numbers, compound interests, partnership, problems on ages, etc."
                : `Explore the available topics in ${selectedAssessment.title}.`}
            </p>
          </div>

          {/* Search and View */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl font-bold text-[#111d49] dark:text-slate-100">
              All Assessments
            </h2>

            <div className="flex items-center gap-3">
              <div className="flex flex-1 items-center gap-2 rounded-full border border-[#e1e8f8] bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900 sm:w-72">
                <Search size={18} className="text-[#7085ac] dark:text-slate-400" />
                <input
                  type="text"
                  placeholder="Search assessments..."
                  value={detailSearch}
                  onChange={(e) => setDetailSearch(e.target.value)}
                  className="w-full bg-transparent text-sm text-[#111d49] outline-none dark:text-slate-100 dark:placeholder:text-slate-500"
                />
              </div>

              <div className="flex rounded-xl border border-[#e1e8f8] bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
                <button
                  onClick={() => setView("grid")}
                  className={`rounded-lg p-2 ${
                    view === "grid"
                      ? "bg-indigo-600 text-white"
                      : "text-[#7085ac] dark:text-slate-400"
                  }`}
                >
                  <Grid2X2 size={19} />
                </button>

                <button
                  onClick={() => setView("list")}
                  className={`rounded-lg p-2 ${
                    view === "list"
                      ? "bg-indigo-600 text-white"
                      : "text-[#7085ac] dark:text-slate-400"
                  }`}
                >
                  <List size={19} />
                </button>
              </div>
            </div>
          </div>

          {/* Topic Cards */}
          <div
            className={
              view === "grid"
                ? "grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4"
                : "flex flex-col gap-4"
            }
          >
            {individualAssessments.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#e1e8f8] bg-white p-6 shadow-sm transition hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center gap-2 text-sm font-medium text-green-600 dark:text-green-400">
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500"></span>
                  Active
                </div>

                <h3 className="mt-5 min-h-12 text-lg font-bold text-[#111d49] dark:text-slate-100">
                  {item.title}
                </h3>

                <div className="my-4 border-t border-[#edf0f8] dark:border-slate-800"></div>

                <div className="flex gap-8">
                  <div>
                    <p className="font-bold text-[#111d49] dark:text-slate-100">
                      {item.marks}.00
                    </p>
                    <p className="text-xs text-[#7085ac] dark:text-slate-400">
                      MARKS
                    </p>
                  </div>

                  <div>
                    <p className="font-bold text-[#111d49] dark:text-slate-100">
                      {item.duration}
                    </p>
                    <p className="text-xs text-[#7085ac] dark:text-slate-400">
                      DURATION
                    </p>
                  </div>
                </div>

                {/* Open button - does not start a test */}
                <button
                  type="button"
                  className="mt-5 rounded-xl bg-indigo-50 px-6 py-3 font-semibold text-indigo-700 transition hover:bg-indigo-100 dark:bg-indigo-900/30 dark:text-indigo-400 dark:hover:bg-indigo-900/50"
                >
                  Open
                </button>
              </div>
            ))}
          </div>

          {individualAssessments.length === 0 && (
            <div className="py-16 text-center">
              <ClipboardCheck
                size={45}
                className="mx-auto mb-3 text-indigo-300"
              />
              <h2 className="font-semibold text-[#111d49] dark:text-slate-100">
                No assessments found
              </h2>
            </div>
          )}
        </>
      )}
    </div>
  );
}
