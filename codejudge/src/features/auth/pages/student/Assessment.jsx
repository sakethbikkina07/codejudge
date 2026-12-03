
import { useState } from "react";
import {
  Search,
  Grid2X2,
  List,
  ClipboardCheck,
  ChevronRight,
  ArrowLeft,
} from "lucide-react";

const categories = [
  "All",
  "Aptitude",
  "CRT Topic wise",
  "Coding",
  "Vocabulary",
  "Competitive Coding",
  "Screening Test",
  "Company Specific",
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
  { title: "Placement Screening", category: "Screening Test", count: 25 },
];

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
  "Boats and Streams - Advanced",
];

function getIndividualAssessments(item) {
  if (item.title === "Quant Topicwise") {
    return quantNames.map((name, index) => ({
      title: name,
      marks: index === 4 ? 17 : 20,
      duration: 40,
    }));
  }

  return Array.from({ length: item.count }, (_, index) => ({
    title: `${item.title} - Topic ${index + 1}`,
    marks: 20,
    duration: 40,
  }));
}

export function Assessment() {
  const [search, setSearch] = useState("");
  const [active, setActive] = useState("All");
  const [view, setView] = useState("grid");
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [detailSearch, setDetailSearch] = useState("");

  // Filter assessment categories
  const filtered = assessments.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      active === "All" || item.category === active;

    return matchesSearch && matchesCategory;
  });

  // Category counts
  const counts = categories.map((category) => ({
    name: category,
    count:
      category === "All"
        ? assessments.length
        : assessments.filter((a) => a.category === category).length,
  }));

  // Filter individual topics
  const individualAssessments = selectedAssessment
    ? getIndividualAssessments(selectedAssessment).filter((item) =>
        item.title.toLowerCase().includes(detailSearch.toLowerCase())
      )
    : [];

  // Reusable Grid/List buttons
  const ViewToggle = () => (
    <div className="flex shrink-0 rounded-xl border border-[#e1e8f8] bg-white p-1 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <button
        type="button"
        onClick={() => setView("grid")}
        aria-label="Grid view"
        className={`rounded-lg p-2 transition ${
          view === "grid"
            ? "bg-indigo-600 text-white"
            : "text-[#7085ac] hover:bg-indigo-50 dark:text-slate-400 dark:hover:bg-slate-800"
        }`}
      >
        <Grid2X2 size={19} />
      </button>

      <button
        type="button"
        onClick={() => setView("list")}
        aria-label="List view"
        className={`rounded-lg p-2 transition ${
          view === "list"
            ? "bg-indigo-600 text-white"
            : "text-[#7085ac] hover:bg-indigo-50 dark:text-slate-400 dark:hover:bg-slate-800"
        }`}
      >
        <List size={19} />
      </button>
    </div>
  );

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#f7f9ff] p-3 sm:p-4 md:p-6 lg:p-8 dark:bg-slate-950">

      {!selectedAssessment ? (
        <>
          {/* Main Heading */}
          <div className="mb-6 text-center sm:mb-8">
            <h1 className="text-2xl font-bold text-[#111d49] sm:text-3xl lg:text-4xl dark:text-white">
              Assessments
            </h1>

            <p className="mt-2 text-xs text-[#7085ac] sm:text-sm dark:text-slate-400">
              Test your knowledge and improve your skills.
            </p>
          </div>

          {/* Search */}
          <div className="mx-auto mb-5 w-full max-w-3xl sm:mb-6">
            <div className="flex items-center gap-2 rounded-xl border border-[#e1e8f8] bg-white px-3 py-3 shadow-sm sm:gap-3 sm:rounded-2xl sm:px-4 dark:border-slate-700 dark:bg-slate-900">
              <Search
                className="shrink-0 text-[#7085ac] dark:text-slate-400"
                size={20}
              />

              <input
                type="text"
                placeholder="Search assessments..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full min-w-0 bg-transparent text-sm text-[#111d49] outline-none placeholder:text-[#9aabc7] dark:text-white dark:placeholder:text-slate-500"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="mb-5 flex flex-wrap justify-center gap-2 sm:mb-6 sm:gap-3">
            {counts.map((category) => (
              <button
                type="button"
                key={category.name}
                onClick={() => setActive(category.name)}
                className={`rounded-full border px-3 py-2 text-xs font-medium transition sm:px-4 sm:text-sm ${
                  active === category.name
                    ? "border-indigo-600 bg-indigo-600 text-white shadow-md"
                    : "border-[#e1e8f8] bg-white text-[#526b96] hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
                }`}
              >
                {category.name}

                <span
                  className={`ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] sm:ml-2 sm:px-2 sm:text-xs ${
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
          <div className="mb-5 flex justify-end sm:mb-6">
            <ViewToggle />
          </div>

          {/* Assessment Cards */}
          <div
            className={
              view === "grid"
                ? "grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5"
                : "flex flex-col gap-3 sm:gap-4"
            }
          >
            {filtered.map((item) => (
              <div
                key={item.title}
                className={`min-w-0 rounded-xl border border-[#e1e8f8] bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:rounded-2xl sm:p-5 lg:p-6 dark:border-slate-700 dark:bg-slate-900 ${
                  view === "list"
                    ? "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
                    : "flex flex-col justify-between"
                }`}
              >
                <div className="min-w-0">
                  <span className="inline-block max-w-full break-words rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600 dark:border-indigo-900 dark:bg-indigo-950 dark:text-indigo-300">
                    {item.category}
                  </span>

                  <h2 className="mt-3 break-words text-base font-bold text-[#111d49] sm:mt-4 sm:text-lg dark:text-white">
                    {item.title}
                  </h2>
                </div>

                <div
                  className={`mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#edf0f8] pt-4 dark:border-slate-700 ${
                    view === "list" ? "sm:mt-0 sm:min-w-[230px]" : ""
                  }`}
                >
                  <span className="rounded-full border border-[#e1e8f8] px-3 py-1.5 text-xs text-[#526b96] dark:border-slate-700 dark:text-slate-400">
                    {item.count} assessments
                  </span>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedAssessment(item);
                      setDetailSearch("");
                    }}
                    className="flex items-center gap-1 text-sm font-semibold text-indigo-600 transition hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300"
                  >
                    Open
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* No Results */}
          {filtered.length === 0 && (
            <div className="py-12 text-center sm:py-16">
              <ClipboardCheck
                size={42}
                className="mx-auto mb-3 text-indigo-300 sm:size-12"
              />

              <h2 className="text-base font-semibold text-[#111d49] sm:text-lg dark:text-white">
                No assessments found
              </h2>

              <p className="mt-2 text-xs text-[#7085ac] sm:text-sm dark:text-slate-400">
                Try another search or category.
              </p>
            </div>
          )}
        </>
      ) : (
        <>
          {/* Back Button */}
          <button
            type="button"
            onClick={() => {
              setSelectedAssessment(null);
              setDetailSearch("");
            }}
            className="mb-5 flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-800 sm:mb-6 sm:text-base dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            <ArrowLeft size={19} />
            Back to Assessments
          </button>

          {/* Individual Assessment Heading */}
          <div className="mb-6 sm:mb-8">
            <h1 className="break-words text-2xl font-bold text-[#111d49] sm:text-3xl lg:text-4xl dark:text-white">
              {selectedAssessment.title}
            </h1>

            <p className="mt-2 max-w-2xl text-xs leading-6 text-[#526b96] sm:text-sm dark:text-slate-400">
              {selectedAssessment.title === "Quant Topicwise"
                ? "Quantitative Aptitude Questions and Answers contains concepts and topics such as averages, numbers, compound interests, partnership, problems on ages, etc."
                : `Explore the available topics in ${selectedAssessment.title}.`}
            </p>
          </div>

          {/* Search and View */}
          <div className="mb-5 flex flex-col gap-4 sm:mb-6 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="text-lg font-bold text-[#111d49] sm:text-xl dark:text-white">
              All Assessments
            </h2>

            <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center lg:w-auto">
              <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-[#e1e8f8] bg-white px-3 py-3 sm:w-72 sm:flex-none sm:rounded-full sm:px-4 dark:border-slate-700 dark:bg-slate-900">
                <Search
                  size={18}
                  className="shrink-0 text-[#7085ac] dark:text-slate-400"
                />

                <input
                  type="text"
                  placeholder="Search topics..."
                  value={detailSearch}
                  onChange={(e) => setDetailSearch(e.target.value)}
                  className="w-full min-w-0 bg-transparent text-sm text-[#111d49] outline-none dark:text-white dark:placeholder:text-slate-500"
                />
              </div>

              <div className="flex justify-end">
                <ViewToggle />
              </div>
            </div>
          </div>

          {/* Individual Topic Cards */}
          <div
            className={
              view === "grid"
                ? "grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5"
                : "flex flex-col gap-3 sm:gap-4"
            }
          >
            {individualAssessments.map((item) => (
              <div
                key={item.title}
                className={`min-w-0 rounded-xl border border-[#e1e8f8] bg-white p-4 shadow-sm transition hover:shadow-lg sm:rounded-2xl sm:p-5 lg:p-6 dark:border-slate-700 dark:bg-slate-900 ${
                  view === "list"
                    ? "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
                    : ""
                }`}
              >
                <div className="min-w-0">
                  {/* Status */}
                  <div className="flex items-center gap-2 text-xs font-medium text-green-600 sm:text-sm dark:text-green-400">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-green-500"></span>
                    Active
                  </div>

                  {/* Topic Name */}
                  <h3 className="mt-3 break-words text-base font-bold text-[#111d49] sm:mt-5 sm:min-h-12 sm:text-lg dark:text-white">
                    {item.title}
                  </h3>
                </div>

                {/* Marks and Duration */}
                <div
                  className={`mt-4 border-t border-[#edf0f8] pt-4 dark:border-slate-700 ${
                    view === "list"
                      ? "flex flex-wrap items-center justify-between gap-4 sm:mt-0 sm:min-w-[300px]"
                      : ""
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-8">
                    <div>
                      <p className="text-base font-bold text-[#111d49] sm:text-lg dark:text-white">
                        {item.marks}.00
                      </p>

                      <p className="text-[10px] font-medium text-[#7085ac] sm:text-xs dark:text-slate-400">
                        MARKS
                      </p>
                    </div>

                    <div>
                      <p className="text-base font-bold text-[#111d49] sm:text-lg dark:text-white">
                        {item.duration}
                      </p>

                      <p className="text-[10px] font-medium text-[#7085ac] sm:text-xs dark:text-slate-400">
                        DURATION
                      </p>
                    </div>
                  </div>

                  {/* Open button - does not start a test */}
                  <button
                    type="button"
                    className={`mt-4 w-full rounded-xl bg-indigo-50 px-5 py-2.5 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100 sm:w-auto sm:px-6 sm:py-3 dark:bg-indigo-950 dark:text-indigo-300 dark:hover:bg-indigo-900 ${
                      view === "list" ? "sm:mt-0" : ""
                    }`}
                  >
                    Open
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* No Topics Found */}
          {individualAssessments.length === 0 && (
            <div className="py-12 text-center sm:py-16">
              <ClipboardCheck
                size={42}
                className="mx-auto mb-3 text-indigo-300"
              />

              <h2 className="text-base font-semibold text-[#111d49] sm:text-lg dark:text-white">
                No assessments found
              </h2>

              <p className="mt-2 text-xs text-[#7085ac] sm:text-sm dark:text-slate-400">
                Try searching with another topic name.
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
