
import React, { useMemo, useState } from "react";
import {
  Trophy,
  Users,
  Code2,
  Search,
  TrendingUp,
  Flame,
  Crown,
  Sparkles,
  Podium,
} from "lucide-react";

const students = [
  { id: 1, name: "Rahul Kumar", username: "@rahulk", solved: 145, all: 2890, monthly: 1580, weekly: 420, streak: 12, color: "from-amber-400 to-orange-500" },
  { id: 2, name: "Ananya Sharma", username: "@ananya", solved: 128, all: 2450, monthly: 1390, weekly: 380, streak: 10, color: "from-violet-500 to-purple-600" },
  { id: 3, name: "Vikram Patel", username: "@vikram", solved: 112, all: 2120, monthly: 1210, weekly: 310, streak: 8, color: "from-emerald-400 to-teal-500" },
  { id: 4, name: "Sneha Reddy", username: "@sneha", solved: 98, all: 1950, monthly: 1050, weekly: 285, streak: 7, color: "from-pink-400 to-rose-500" },
  { id: 5, name: "Arjun Rao", username: "@arjun", solved: 87, all: 1780, monthly: 980, weekly: 260, streak: 6, color: "from-sky-400 to-blue-500", isYou: true },
  { id: 6, name: "Meera Nair", username: "@meera", solved: 82, all: 1640, monthly: 910, weekly: 230, streak: 5, color: "from-orange-400 to-red-500" },
  { id: 7, name: "Kiran Das", username: "@kiran", solved: 76, all: 1510, monthly: 850, weekly: 205, streak: 4, color: "from-teal-400 to-cyan-500" },
  { id: 8, name: "Pooja Verma", username: "@pooja", solved: 70, all: 1390, monthly: 790, weekly: 190, streak: 3, color: "from-rose-400 to-pink-500" },
];

const periods = [
  { label: "Weekly", key: "weekly" },
  { label: "Monthly", key: "monthly" },
  { label: "All Time", key: "all" },
];

export const LeaderboardPage = () => {
  const [period, setPeriod] = useState("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("points");

  const rankedStudents = useMemo(
    () => [...students].sort((a, b) => b[period] - a[period]),
    [period]
  );

  const visibleStudents = useMemo(() => {
    const result = rankedStudents.filter((student) =>
      `${student.name} ${student.username}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );

    if (sortBy === "solved") {
      result.sort((a, b) => b.solved - a.solved);
    }

    return result;
  }, [rankedStudents, search, sortBy]);

  const topThree = rankedStudents.slice(0, 3);
  const yourStudent = students.find((s) => s.isYou);
  const yourRank = rankedStudents.findIndex((s) => s.isYou) + 1;

  const podium = [
    { student: topThree[1], rank: 2, medal: "🥈" },
    { student: topThree[0], rank: 1, medal: "🥇" },
    { student: topThree[2], rank: 3, medal: "🥉" },
  ];

  return (
    <div className="mx-auto w-full min-w-0 max-w-full space-y-5 overflow-x-hidden bg-slate-50 p-3 text-slate-900 transition-colors duration-300 dark:bg-[#0b1120] dark:text-slate-100 sm:space-y-7 sm:p-5 lg:p-0">

      {/* HEADER */}
      <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-bold tracking-widest text-indigo-600 dark:text-indigo-400">
            <Sparkles size={16} />
            COMPETE • IMPROVE • ACHIEVE
          </div>

          <h1 className="text-xl font-bold tracking-tight text-slate-700 dark:text-white sm:text-2xl">
            Leaderboard
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Discover top performers and track your coding journey.
          </p>
        </div>

        <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-lg bg-indigo-50 px-3.5 py-2.5 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">
          <Podium size={16} />
          <span className="text-xs font-medium">Student Rankings</span>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3 sm:gap-4">
        <StatCard
          icon={Users}
          title="Total Students"
          value="250"
          subtitle="Active learners"
          color="indigo"
        />

        <StatCard
          icon={Code2}
          title="Problems Solved"
          value="1,840"
          subtitle="Community achievements"
          color="emerald"
        />

        <StatCard
          icon={Trophy}
          title="Your Current Rank"
          value={`#${yourRank}`}
          subtitle="Among participating students"
          color="amber"
        />
      </div>

      {/* PODIUM */}
      <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:shadow-md dark:border-slate-800 dark:bg-[#111b2e] sm:p-6">

        <div className="mb-6 sm:mb-7">
          <div className="flex items-center gap-2">
            <Crown className="text-amber-500" size={21} />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Top Performers
            </h2>
          </div>

          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
            Celebrating our highest scoring students.
          </p>
        </div>

        <div className="mx-auto grid w-full max-w-3xl grid-cols-3 items-end gap-2 sm:gap-6">

          {podium.map(({ student, rank, medal }) => (
            <div
              key={student.id}
              className="flex min-w-0 flex-col items-center transition-transform duration-300 hover:-translate-y-1"
            >
              <span className="mb-2 text-xl sm:text-3xl">
                {medal}
              </span>

              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${student.color} text-[10px] font-bold text-white shadow-lg ring-4 ring-slate-100 dark:ring-slate-800 sm:h-16 sm:w-16 sm:text-base`}
              >
                {student.name.split(" ").map((n) => n[0]).join("")}
              </div>

              <h3 className="mt-3 w-full truncate text-center text-xs font-bold text-slate-800 dark:text-white sm:text-sm">
                {student.name.split(" ")[0]}
              </h3>

              <p className="mt-1 text-[9px] text-slate-500 dark:text-slate-400 sm:text-xs">
                {rank === 1 ? "1st Place" : rank === 2 ? "2nd Place" : "3rd Place"}
              </p>

              <p className="mt-2 text-xs font-bold text-indigo-600 dark:text-indigo-300 sm:text-lg">
                {student[period].toLocaleString()}
              </p>

              <div
                className={`mt-3 flex w-full max-w-[190px] items-center justify-center rounded-t-xl transition-all duration-500 ${
                  rank === 1
                    ? "h-20 bg-gradient-to-b from-amber-300 to-amber-500 sm:h-32"
                    : rank === 2
                    ? "h-14 bg-gradient-to-b from-slate-300 to-slate-400 dark:from-slate-400 dark:to-slate-600 sm:h-24"
                    : "h-10 bg-gradient-to-b from-orange-400 to-orange-600 sm:h-20"
                }`}
              >
                <span className="text-xl font-black text-white sm:text-3xl">
                  {rank}
                </span>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* ALL RANKINGS */}
      <section className="w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#111b2e]">

        {/* RANKING HEADER */}
        <div className="border-b border-slate-200 p-4 dark:border-slate-800 sm:p-6">

          <div className="flex min-w-0 flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                All Rankings
              </h2>

              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                Explore student performance and achievements.
              </p>
            </div>

            {/* PERIOD FILTERS */}
            <div className="flex w-full min-w-0 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-[#0b1120] sm:w-fit">
              {periods.map((item) => (
                <button
                  key={item.key}
                  onClick={() => setPeriod(item.key)}
                  className={`min-w-0 flex-1 rounded-lg px-2 py-2 text-xs font-semibold transition-all duration-300 sm:flex-none sm:px-4 ${
                    period === item.key
                      ? "bg-white text-indigo-700 shadow-sm dark:bg-indigo-600 dark:text-white"
                      : "text-slate-500 hover:bg-slate-200 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* SEARCH AND SORT */}
          <div className="mt-5 flex min-w-0 flex-col gap-3 sm:flex-row">

            <div className="relative min-w-0 flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search students by name..."
                className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-[#0b1120] dark:text-white dark:placeholder:text-slate-500 dark:focus:bg-[#111b2e]"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full min-w-0 cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 outline-none transition focus:border-indigo-500 dark:border-slate-700 dark:bg-[#0b1120] dark:text-slate-300 sm:w-auto sm:max-w-[230px]"
            >
              <option value="points">Sort by Points</option>
              <option value="solved">Sort by Problems Solved</option>
            </select>
          </div>
        </div>

        {/* DESKTOP / TABLET TABLE */}
        <div className="hidden w-full overflow-x-auto md:block">
          <table className="w-full min-w-[570px] text-left">

            <thead className="bg-slate-50 dark:bg-[#172338]">
              <tr className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <th className="px-5 py-4">Rank / Student</th>
                <th className="px-5 py-4 text-center">Solved</th>
                <th className="px-5 py-4 text-right">Points</th>
                <th className="px-5 py-4 text-right">Streak</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {visibleStudents.map((student) => {
                const rank =
                  rankedStudents.findIndex((s) => s.id === student.id) + 1;

                return (
                  <StudentTableRow
                    key={student.id}
                    student={student}
                    rank={rank}
                    period={period}
                  />
                );
              })}

              {visibleStudents.length === 0 && (
                <tr>
                  <td
                    colSpan="4"
                    className="py-12 text-center text-sm text-slate-500 dark:text-slate-400"
                  >
                    No students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* MOBILE STUDENT CARDS */}
        <div className="grid grid-cols-1 gap-3 p-3 md:hidden">
          {visibleStudents.map((student) => {
            const rank =
              rankedStudents.findIndex((s) => s.id === student.id) + 1;

            return (
              <div
                key={student.id}
                className={`min-w-0 rounded-xl border p-3 transition-all duration-300 ${
                  student.isYou
                    ? "border-indigo-300 bg-indigo-50/70 dark:border-indigo-400/30 dark:bg-indigo-500/[0.08]"
                    : "border-slate-200 bg-white dark:border-slate-700 dark:bg-[#0b1120]"
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">

                  <span className="w-6 shrink-0 text-center text-sm font-bold text-slate-400">
                    #{rank}
                  </span>

                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${student.color} text-xs font-bold text-white`}
                  >
                    {student.name.split(" ").map((n) => n[0]).join("")}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-800 dark:text-white">
                      {student.name}

                      {student.isYou && (
                        <span className="rounded-md bg-indigo-100 px-2 py-1 text-[9px] font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
                          YOU
                        </span>
                      )}
                    </p>

                    <p className="text-xs text-slate-400 dark:text-slate-500">
                      {student.username}
                    </p>
                  </div>

                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-200 pt-3 dark:border-slate-700">

                  <div>
                    <p className="text-[10px] text-slate-400 sm:text-xs">
                      Solved
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-200">
                      {student.solved}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] text-slate-400 sm:text-xs">
                      Points
                    </p>
                    <p className="mt-1 text-sm font-bold text-indigo-600 dark:text-indigo-300">
                      {student[period].toLocaleString()}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] text-slate-400 sm:text-xs">
                      Streak
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 text-sm font-bold text-amber-600 dark:text-amber-400">
                      <Flame size={13} />
                      {student.streak}
                    </p>
                  </div>

                </div>
              </div>
            );
          })}

          {visibleStudents.length === 0 && (
            <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              No students found.
            </div>
          )}
        </div>

        <div className="border-t border-slate-200 p-4 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-500">
          Showing {visibleStudents.length} of {students.length} students
        </div>
      </section>

      {/* YOUR POSITION */}
      <section className="min-w-0 rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-100 via-indigo-100 to-blue-100 p-4 transition-all duration-300 hover:shadow-lg dark:border-indigo-400/20 dark:from-indigo-950 dark:via-indigo-950 dark:to-slate-900 dark:hover:border-indigo-400/40 sm:p-6">

        <div className="flex min-w-0 flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex min-w-0 items-center gap-3 sm:gap-4">

            <div className="shrink-0 rounded-xl bg-indigo-200 p-2.5 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300 sm:p-3">
              <TrendingUp size={22} />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                Your Position
              </p>

              <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                {yourStudent.name}
              </h3>

              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Keep solving problems to climb higher!
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 sm:justify-end sm:gap-5">

            <div className="sm:text-right">
              <p className="text-xs text-indigo-700 dark:text-indigo-300">
                Your Points
              </p>

              <p className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                {yourStudent[period].toLocaleString()}
              </p>
            </div>

            <div className="shrink-0 rounded-xl border border-indigo-200 bg-white/70 px-4 py-3 text-lg font-bold text-indigo-800 dark:border-indigo-400/20 dark:bg-indigo-500/20 dark:text-white">
              #{yourRank}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <p className="pb-2 text-center text-xs text-slate-400 dark:text-slate-500">
        Leaderboard rankings are based on the selected period.
      </p>

    </div>
  );
};

// STATISTICS CARD
function StatCard({ icon: Icon, title, value, subtitle, color }) {
  const styles = {
    indigo:
      "bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400",
    emerald:
      "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400",
    amber:
      "bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400",
  };

  return (
    <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-[#111b2e] dark:shadow-black/10 sm:p-5">

      <div className="flex items-start justify-between gap-3">

        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {title}
          </p>

          <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
            {value}
          </h2>

          <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
            {subtitle}
          </p>
        </div>

        <div className={`shrink-0 rounded-xl p-2.5 sm:p-3 ${styles[color]}`}>
          <Icon size={18} />
        </div>

      </div>
    </div>
  );
}

// DESKTOP TABLE ROW
function StudentTableRow({ student, rank, period }) {
  return (
    <tr
      className={`transition-colors duration-300 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 ${
        student.isYou
          ? "bg-indigo-50/70 dark:bg-indigo-500/[0.08]"
          : ""
      }`}
    >
      <td className="px-5 py-4">
        <div className="flex items-center gap-3">

          <span className="w-5 text-sm font-bold text-slate-400">
            {rank}
          </span>

          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${student.color} text-xs font-bold text-white`}
          >
            {student.name.split(" ").map((n) => n[0]).join("")}
          </div>

          <div className="min-w-0">
            <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-800 dark:text-white">
              {student.name}

              {student.isYou && (
                <span className="rounded-md bg-indigo-100 px-2 py-1 text-[9px] font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
                  YOU
                </span>
              )}
            </p>

            <p className="text-xs text-slate-400 dark:text-slate-500">
              {student.username}
            </p>
          </div>
        </div>
      </td>

      <td className="px-5 py-4 text-center text-sm text-slate-600 dark:text-slate-300">
        {student.solved}
      </td>

      <td className="px-5 py-4 text-right text-sm font-bold text-indigo-700 dark:text-indigo-300">
        {student[period].toLocaleString()}
      </td>

      <td className="px-5 py-4 text-right">
        <span className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold text-amber-600 dark:text-amber-400">
          <Flame size={14} />
          {student.streak}
        </span>
      </td>
    </tr>
  );
}

export default LeaderboardPage;
