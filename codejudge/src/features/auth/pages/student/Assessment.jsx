
import { useState } from "react";
import {
  Search,
  Grid2X2,
  List,
  ClipboardCheck,
  ChevronRight,
  ArrowLeft,
  BookOpen,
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
  { title: "Quant Topicwise", category: "Aptitude", count: 8 },
  { title: "CRT_Quant_TopicWise", category: "CRT Topic wise", count: 8 },
  { title: "CRT_Reasoning_TopicWise", category: "CRT Topic wise", count: 7 },
  { title: "CRT_Verbal_TopicWise", category: "CRT Topic wise", count: 8 },
  { title: "CRT_Verbal_MockTests", category: "CRT Topic wise", count: 6 },
  { title: "Lab Practice", category: "Coding", count: 8 },
  { title: "TPC Verbal Ability", category: "Vocabulary", count: 7 },
  { title: "TPC Arithmetic & Reasoning", category: "Aptitude", count: 8 },
  { title: "Competitive Programming", category: "Competitive Coding", count: 8 },
  { title: "Company Mock Test", category: "Company Specific", count: 6 },
  { title: "Placement Screening", category: "Screening Test", count: 7 },
];

const topicNames = {
  "Quant Topicwise": [
    "D24-07 (Numbers)",
    "Chain Rule",
    "Boats and Streams",
    "Problem on Train",
    "Height and Distance",
    "Simple Interest",
    "Profit and Loss",
    "Time and Work",
  ],
  CRT_Quant_TopicWise: [
    "Number System",
    "Percentages",
    "Profit and Loss",
    "Simple Interest",
    "Time and Work",
    "Averages",
    "Ratio and Proportion",
    "Problems on Ages",
  ],
  CRT_Reasoning_TopicWise: [
    "Number Series",
    "Coding and Decoding",
    "Blood Relations",
    "Direction Sense",
    "Seating Arrangement",
    "Logical Reasoning",
    "Analogy",
  ],
  CRT_Verbal_TopicWise: [
    "Synonyms and Antonyms",
    "Sentence Correction",
    "Reading Comprehension",
    "Fill in the Blanks",
    "Active and Passive Voice",
    "Direct and Indirect Speech",
    "Para Jumbles",
    "Error Detection",
  ],
  CRT_Verbal_MockTests: [
    "Verbal Mock Test 1",
    "Verbal Mock Test 2",
    "Verbal Mock Test 3",
    "Verbal Mock Test 4",
    "Verbal Mock Test 5",
    "Verbal Mock Test 6",
  ],
  "Lab Practice": [
    "C Programming",
    "Java Programming",
    "Python Programming",
    "Arrays",
    "Strings",
    "Functions",
    "Basic Data Structures",
    "Object Oriented Programming",
  ],
  "TPC Verbal Ability": [
    "Vocabulary",
    "Grammar",
    "Sentence Formation",
    "Reading Skills",
    "Comprehension",
    "Error Detection",
    "Para Completion",
  ],
  "TPC Arithmetic & Reasoning": [
    "Arithmetic",
    "Number System",
    "Time and Work",
    "Percentages",
    "Logical Reasoning",
    "Averages",
    "Data Interpretation",
    "Ratio and Proportion",
  ],
  "Competitive Programming": [
    "Basic Algorithms",
    "Arrays and Strings",
    "Sorting",
    "Searching",
    "Recursion",
    "Dynamic Programming",
    "Problem Solving",
    "Greedy Algorithms",
  ],
  "Company Mock Test": [
    "TCS Mock Test",
    "Infosys Mock Test",
    "Wipro Mock Test",
    "Accenture Mock Test",
    "Capgemini Mock Test",
    "Cognizant Mock Test",
  ],
  "Placement Screening": [
    "Quantitative Aptitude",
    "Logical Reasoning",
    "Verbal Ability",
    "Basic Coding",
    "Technical MCQs",
    "Communication Skills",
    "Problem Solving",
  ],
};

const cardStyle =
  "group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-[0_3px_12px_rgba(17,29,73,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-[0_12px_28px_rgba(79,70,229,0.10)] dark:border-[#293b86] dark:bg-[#1b2a61] dark:hover:border-indigo-400";

export function Assessment() {
  const [search, setSearch] = useState("");
  const [active, setActive] = useState("All");
  const [view, setView] = useState("grid");
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [detailSearch, setDetailSearch] = useState("");

  const filtered = assessments.filter((item) => {
    const matchesCategory =
      active === "All" || item.category === active;

    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const counts = categories.map((category) => ({
    name: category,
    count:
      category === "All"
        ? assessments.length
        : assessments.filter((item) => item.category === category).length,
  }));

  const individualAssessments = selectedAssessment
    ? (topicNames[selectedAssessment.title] || []).map((name, index) => ({
        title: name,
        marks: index === 4 ? 17 : 20,
        duration: 40,
      }))
    : [];

  const filteredTopics = individualAssessments.filter((item) =>
    item.title.toLowerCase().includes(detailSearch.toLowerCase())
  );

  const ViewToggle = () => (
    <div className="flex items-center gap-1 rounded-lg border border-gray-200 bg-gray-50 p-1 dark:border-[#354b9b] dark:bg-[#111d49]">
      <button
        type="button"
        onClick={() => setView("grid")}
        aria-label="Grid view"
        className={`rounded-md p-2 transition ${
          view === "grid"
            ? "bg-[#6257F5] text-white shadow-sm"
            : "text-gray-500 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-[#293b86]"
        }`}
      >
        <Grid2X2 size={17} />
      </button>

      <button
        type="button"
        onClick={() => setView("list")}
        aria-label="List view"
        className={`rounded-md p-2 transition ${
          view === "list"
            ? "bg-[#6257F5] text-white shadow-sm"
            : "text-gray-500 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-[#293b86]"
        }`}
      >
        <List size={18} />
      </button>
    </div>
  );

  return (
    <div
      className="min-h-screen bg-[#fafbfc] px-4 py-6 text-[#253047] sm:px-6 lg:px-8 dark:bg-[#111d49] dark:text-white"
      style={{ fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif" }}
    >
      <style>
        {`
          @keyframes cardEnter {
            from {
              opacity: 0;
              transform: translateY(16px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .card-animation {
            animation: cardEnter 0.45s ease-out both;
          }

          @media (prefers-reduced-motion: reduce) {
            .card-animation {
              animation: none !important;
            }
          }
        `}
      </style>

      <div className="mx-auto max-w-[1450px]">
        {!selectedAssessment ? (
          <>
            {/* Page Heading */}
            <div className="mb-6">
              <p className="mb-1 text-sm font-medium tracking-wide text-[#718096] dark:text-indigo-200">
                Improve your skills
              </p>

              <h1 className="text-2xl font-semibold tracking-tight text-[#202b3d] sm:text-3xl dark:text-white">
                Assessments
              </h1>

              <p className="mt-2 text-sm text-[#718096] sm:text-base dark:text-indigo-200">
                Practice and improve your knowledge.
              </p>
            </div>

            {/* Search and Categories */}
            <div className="mb-8 rounded-2xl border border-[#e8ebf0] bg-white p-4 shadow-sm sm:p-5 dark:border-[#293b86] dark:bg-[#1b2a61]">
              <div className="relative">
                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search assessments by name..."
                  className="h-12 w-full rounded-xl border border-[#e6e9ef] bg-[#fafbfc] pl-12 pr-4 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-[#6257F5] focus:ring-2 focus:ring-indigo-100 dark:border-[#354b9b] dark:bg-[#111d49] dark:text-white dark:focus:ring-indigo-900"
                />
              </div>

              {/* Category Buttons */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {counts.map((category) => (
                  <button
                    type="button"
                    key={category.name}
                    onClick={() => setActive(category.name)}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 active:scale-95 ${
                      active === category.name
                        ? "bg-[#5140F5] text-white shadow-sm"
                        : "bg-[#F8F9FC] text-[#475569] hover:bg-[#EEF0FF] hover:text-[#5140F5] dark:bg-[#293b86] dark:text-gray-200 dark:hover:bg-[#354b9b]"
                    }`}
                  >
                    {category.name}
                    <span className="ml-1.5 text-xs opacity-70">
                      {category.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Available Assessments */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-[#253047] sm:text-xl dark:text-white">
                  Available Assessments
                </h2>
                <p className="mt-1 text-sm text-gray-500 dark:text-indigo-200">
                  {filtered.length} assessments available
                </p>
              </div>

              <ViewToggle />
            </div>

            {/* Assessment Cards */}
            {filtered.length > 0 ? (
              <div
                className={
                  view === "grid"
                    ? "grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
                    : "flex flex-col gap-4"
                }
              >
                {filtered.map((item, index) => (
                  <div
                    key={item.title}
                    className={`${cardStyle} card-animation ${
                      view === "list" ? "min-h-[150px]" : "min-h-[210px]"
                    }`}
                    style={{ animationDelay: `${index * 70}ms` }}
                  >
                    <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-indigo-50/70 transition-all duration-300 group-hover:scale-125 dark:bg-indigo-900/20" />

                    <div className="relative flex h-full flex-col p-5 sm:p-6">
                      <div className="mb-5 flex items-start justify-between gap-3">
                        <span className="rounded-md bg-[#F1F3F7] px-3 py-1.5 text-xs font-medium text-[#526078] dark:bg-[#293b86] dark:text-indigo-100">
                          {item.category}
                        </span>

                        <div className="rounded-lg bg-indigo-50 p-2 text-[#6257F5] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 dark:bg-[#293b86] dark:text-indigo-200">
                          <BookOpen size={20} />
                        </div>
                      </div>

                      <h3 className="mb-2 text-lg font-semibold tracking-tight text-[#253047] transition-colors group-hover:text-[#6257F5] dark:text-white dark:group-hover:text-indigo-300">
                        {item.title}
                      </h3>

                      <p className="mb-5 text-sm leading-relaxed text-[#8290a5] dark:text-indigo-200">
                        Improve your skills with topic-wise practice assessments.
                      </p>

                      <div className="mt-auto flex items-center justify-between border-t border-[#edf0f4] pt-4 dark:border-[#354b9b]">
                        <div className="flex items-center gap-2 text-sm text-[#718096] dark:text-indigo-200">
                          <ClipboardCheck size={16} />
                          <span>{item.count} Assessments</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setSelectedAssessment(item);
                            setDetailSearch("");
                            setView("grid");
                          }}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#6257F5] px-4 py-2 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5145e8] hover:shadow-md active:scale-95"
                        >
                          View
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-gray-300 bg-white py-16 text-center dark:border-[#354b9b] dark:bg-[#1b2a61]">
                <Search className="mx-auto mb-3 text-gray-400" size={30} />
                <h3 className="text-base font-semibold text-gray-700 dark:text-white">
                  No assessments found
                </h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-indigo-200">
                  Try another search or category.
                </p>
              </div>
            )}
          </>
        ) : (
          <>
            {/* Topic Detail Page */}
            <div className="mb-6">
              <button
                type="button"
                onClick={() => {
                  setSelectedAssessment(null);
                  setDetailSearch("");
                  setView("grid");
                }}
                className="mb-5 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[#6257F5] transition hover:bg-indigo-50 dark:text-indigo-200 dark:hover:bg-[#293b86]"
              >
                <ArrowLeft size={17} />
                Back to Assessments
              </button>

              <p className="mb-1 text-sm font-medium text-[#718096] dark:text-indigo-200">
                Assessment Topics
              </p>

              <h1 className="text-2xl font-semibold tracking-tight text-[#202b3d] sm:text-3xl dark:text-white">
                {selectedAssessment.title}
              </h1>

              <p className="mt-2 text-sm text-[#718096] dark:text-indigo-200">
                Select a topic to view its assessment details.
              </p>
            </div>

            {/* Topic Search */}
            <div className="mb-7 rounded-2xl border border-[#e8ebf0] bg-white p-4 shadow-sm dark:border-[#293b86] dark:bg-[#1b2a61]">
              <div className="relative">
                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={detailSearch}
                  onChange={(e) => setDetailSearch(e.target.value)}
                  placeholder="Search topics..."
                  className="h-12 w-full rounded-xl border border-[#e6e9ef] bg-[#fafbfc] pl-12 pr-4 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-[#6257F5] focus:ring-2 focus:ring-indigo-100 dark:border-[#354b9b] dark:bg-[#111d49] dark:text-white"
                />
              </div>
            </div>

            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-[#253047] sm:text-xl dark:text-white">
                  Available Topics
                </h2>
                <p className="mt-1 text-sm text-gray-500 dark:text-indigo-200">
                  {filteredTopics.length} topics available
                </p>
              </div>

              <ViewToggle />
            </div>

            {filteredTopics.length > 0 ? (
              <div
                className={
                  view === "grid"
                    ? "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
                    : "flex flex-col gap-3"
                }
              >
                {filteredTopics.map((item, index) => (
                  <div
                    key={item.title}
                    className={`${cardStyle} card-animation ${
                      view === "list" ? "min-h-[110px]" : "min-h-[170px]"
                    }`}
                    style={{ animationDelay: `${index * 60}ms` }}
                  >
                    <div className="flex h-full flex-col p-5">
                      <div className="mb-4 flex items-start justify-between gap-3">
                        <div className="rounded-lg bg-indigo-50 p-2.5 text-[#6257F5] dark:bg-[#293b86] dark:text-indigo-200">
                          <BookOpen size={19} />
                        </div>

                        <span className="rounded-md bg-[#F1F3F7] px-2.5 py-1 text-xs font-medium text-[#526078] dark:bg-[#293b86] dark:text-indigo-100">
                          Topic {index + 1}
                        </span>
                      </div>

                      <h3 className="mb-4 text-base font-semibold text-[#253047] dark:text-white">
                        {item.title}
                      </h3>

                      <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#edf0f4] pt-4 dark:border-[#354b9b]">
                        <span className="text-xs text-gray-500 dark:text-indigo-200">
                          {item.marks} Marks · {item.duration} Mins
                        </span>

                        <button
                          type="button"
                          className="rounded-lg bg-[#6257F5] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#5145e8] active:scale-95"
                        >
                          Open
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-gray-300 bg-white py-16 text-center dark:border-[#354b9b] dark:bg-[#1b2a61]">
                <Search className="mx-auto mb-3 text-gray-400" size={30} />
                <h3 className="text-base font-semibold text-gray-700 dark:text-white">
                  No topics found
                </h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-indigo-200">
                  Try another topic name.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
