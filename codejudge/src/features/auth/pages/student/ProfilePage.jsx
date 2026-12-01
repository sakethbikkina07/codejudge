
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowRight,
  CheckCircle2,
  Edit3,
  Flame,
  GraduationCap,
  MapPin,
  Trophy,
  X,
  ChevronLeft,
  ChevronRight,
  Send,
} from "lucide-react";

export function ProfilePage() {
  const navigate = useNavigate();

  const [year, setYear] = useState(new Date().getFullYear());
  const [showEdit, setShowEdit] = useState(false);

  const [profile, setProfile] = useState({
    name: "pallavi",
    username: "pallavi23",
    role: "Student",
    course: "B.Tech CSE",
    college: "Aditya Institute of Technology and Management",
    location: "Tekkali, Andhra Pradesh",
    bio: "Passionate about problem solving and building cool things. Always learning!",
    skills: ["C++", "Java", "Python", "DSA", "Web Dev"],
  });

  const [editData, setEditData] = useState(profile);

  // STATISTICS
  const stats = [
    {
      label: "Problems Solved",
      value: "124",
      icon: CheckCircle2,
      color:
        "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-400",
    },
    {
      label: "Day Streak",
      value: "12",
      icon: Flame,
      color:
        "bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-400",
    },
    {
      label: "Global Rank",
      value: "#245",
      icon: Trophy,
      color:
        "bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400",
    },
    {
      label: "Submissions",
      value: "350",
      icon: Send,
      color:
        "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400",
    },
  ];

  // RECENT SUBMISSIONS
  const submissions = [
    {
      title: "Two Sum",
      difficulty: "Easy",
      status: "Accepted",
      language: "Java",
      date: "Nov 04, 2026",
    },
    {
      title: "Reverse Linked List",
      difficulty: "Medium",
      status: "Accepted",
      language: "Python",
      date: "Nov 03, 2026",
    },
    {
      title: "Valid Parentheses",
      difficulty: "Easy",
      status: "Accepted",
      language: "Java",
      date: "Nov 02, 2026",
    },
  ];

  // ACTIVITY DATA
  const activity = useMemo(() => {
    const data = {};
    const today = new Date();

    const totalDays =
      Math.floor(
        (new Date(year, 11, 31) - new Date(year, 0, 1)) /
          86400000
      ) + 1;

    for (let i = 0; i < totalDays; i++) {
      const date = new Date(year, 0, i + 1);

      if (date > today) continue;

      const key = [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0"),
      ].join("-");

      const value = (i * 7 + date.getDate() * 3) % 10;

      data[key] = value > 6 ? (value % 5) + 1 : 0;
    }

    return data;
  }, [year]);

  // HEATMAP COLORS
  const getColor = (count) => {
    if (count === 0)
      return "bg-[#edf1fa] dark:bg-slate-800";

    if (count <= 2)
      return "bg-[#c7d2fe] dark:bg-indigo-950";

    if (count <= 4)
      return "bg-[#818cf8] dark:bg-indigo-800";

    if (count <= 6)
      return "bg-[#6366f1] dark:bg-indigo-600";

    return "bg-[#3730a3] dark:bg-indigo-400";
  };

  // BUILD CALENDAR
  const weeks = useMemo(() => {
    const start = new Date(year, 0, 1);

    start.setDate(
      start.getDate() - ((start.getDay() + 6) % 7)
    );

    const result = [];
    const current = new Date(start);

    while (current.getFullYear() <= year) {
      const week = [];

      for (let i = 0; i < 7; i++) {
        const date = new Date(current);

        const key = [
          date.getFullYear(),
          String(date.getMonth() + 1).padStart(2, "0"),
          String(date.getDate()).padStart(2, "0"),
        ].join("-");

        week.push({
          key,
          count: activity[key] || 0,
          valid: date.getFullYear() === year,
        });

        current.setDate(current.getDate() + 1);
      }

      result.push(week);

      if (current.getFullYear() > year) break;
    }

    return result;
  }, [year, activity]);

  // YEARLY TOTAL
  const yearlyTotal = useMemo(
    () =>
      Object.entries(activity).reduce(
        (sum, [date, count]) =>
          date.startsWith(String(year)) ? sum + count : sum,
        0
      ),
    [year, activity]
  );

  // SAVE PROFILE
  const saveProfile = () => {
    setProfile(editData);
    setShowEdit(false);
  };

  return (
    <main className="min-h-screen w-full overflow-x-clip px-3 py-4 text-slate-800 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100 sm:px-5 sm:py-5 md:px-6 lg:px-8 lg:py-7">

      <div className="mx-auto flex w-full max-w-[1450px] min-w-0 flex-col gap-4 sm:gap-5">

        {/* PROFILE DETAILS */}
        <section className="w-full min-w-0 rounded-2xl border border-indigo-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5 md:p-6">

          <div className="flex min-w-0 flex-col gap-5 sm:gap-6 md:flex-row md:items-start">

            {/* AVATAR */}
            <div className="relative mx-auto shrink-0 md:mx-0">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-indigo-100 bg-indigo-50 text-3xl font-bold text-indigo-700 shadow-sm dark:border-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 sm:h-24 sm:w-24 sm:text-4xl lg:h-28 lg:w-28">
                {profile.name.charAt(0).toUpperCase()}
              </div>

              <div className="absolute bottom-0 right-0 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-indigo-600 text-white shadow dark:border-slate-900 sm:h-8 sm:w-8">
                <Edit3 size={14} />
              </div>
            </div>

            {/* PROFILE INFORMATION */}
            <div className="min-w-0 flex-1">

              <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

                <div className="min-w-0 flex-1 text-center sm:text-left">

                  <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start sm:gap-3">

                    <h1 className="max-w-full break-words text-xl font-bold leading-tight text-indigo-950 dark:text-slate-100 sm:text-2xl lg:text-3xl">
                      {profile.name}
                    </h1>

                    <span className="shrink-0 rounded-full bg-indigo-100 px-3 py-1 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300">
                      {profile.role}
                    </span>

                  </div>

                  <p className="mt-2 break-all text-xs font-medium text-indigo-500 dark:text-indigo-400 sm:text-sm">
                    @{profile.username}
                  </p>

                </div>

                <button
                  onClick={() => {
                    setEditData(profile);
                    setShowEdit(true);
                  }}
                  className="flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-700 sm:w-auto sm:text-sm"
                >
                  <Edit3 size={15} />
                  Edit Profile
                </button>

              </div>

              {/* EDUCATION AND LOCATION */}
              <div className="mt-4 flex min-w-0 flex-col gap-3 text-xs text-slate-600 dark:text-slate-300 sm:text-sm">

                <p className="flex min-w-0 items-start justify-center gap-2 text-center sm:justify-start sm:text-left">
                  <GraduationCap
                    size={17}
                    className="mt-0.5 shrink-0 text-indigo-600 dark:text-indigo-400"
                  />

                  <span className="min-w-0 break-words">
                    {profile.course} · {profile.college}
                  </span>
                </p>

                <p className="flex items-center justify-center gap-2 sm:justify-start">
                  <MapPin
                    size={17}
                    className="shrink-0 text-indigo-600 dark:text-indigo-400"
                  />

                  <span className="break-words">
                    {profile.location}
                  </span>
                </p>

              </div>

              {/* BIO */}
              <p className="mt-3 break-words text-xs leading-6 text-slate-600 dark:text-slate-300 sm:text-sm sm:text-left text-center">
                {profile.bio}
              </p>

              {/* SKILLS */}
              <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
                {profile.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-[11px] font-semibold text-indigo-700 transition hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 dark:hover:bg-indigo-900 sm:text-xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* STATISTICS */}
        <section className="grid min-w-0 grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:gap-3 xl:grid-cols-4">

          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="flex min-w-0 items-center gap-2.5 rounded-xl border border-indigo-100 bg-white p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 sm:p-3.5"
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full sm:h-10 sm:w-10 ${item.color}`}
                >
                  <Icon size={18} />
                </div>

                <div className="min-w-0 flex-1">
                  <h2 className="text-base font-bold text-indigo-950 dark:text-slate-100 sm:text-lg">
                    {item.value}
                  </h2>

                  <p className="mt-0.5 break-words text-[10px] font-medium text-slate-500 dark:text-slate-400 sm:text-xs">
                    {item.label}
                  </p>
                </div>

                <ChevronRight
                  size={16}
                  className="shrink-0 text-indigo-600 dark:text-indigo-400"
                />
              </div>
            );
          })}

        </section>

        {/* CODING STREAK */}
        <section className="min-w-0 w-full rounded-2xl border border-[#e1e8f8] bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">

          {/* HEADER */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">

            <h2 className="flex items-center gap-2 text-sm font-bold text-[#10204b] dark:text-slate-100 sm:text-base">
              <Flame
                size={19}
                className="shrink-0 text-orange-500"
              />
              Coding Streak
            </h2>

            <div className="flex shrink-0 items-center gap-1.5">

              <button
                onClick={() => setYear(year - 1)}
                aria-label="Previous year"
                className="rounded-lg p-1.5 text-[#7085ac] transition hover:bg-[#eef0ff] hover:text-[#6366f1] dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <ChevronLeft size={17} />
              </button>

              <span className="min-w-[42px] text-center text-xs font-semibold text-[#10204b] dark:text-slate-100">
                {year}
              </span>

              <button
                onClick={() => setYear(year + 1)}
                disabled={year >= new Date().getFullYear()}
                aria-label="Next year"
                className="rounded-lg p-1.5 text-[#7085ac] transition hover:bg-[#eef0ff] hover:text-[#6366f1] disabled:opacity-30 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <ChevronRight size={17} />
              </button>

            </div>
          </div>

          {/* YEARLY TOTAL */}
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <p className="text-2xl font-bold text-[#10204b] dark:text-slate-100 sm:text-3xl">
              {yearlyTotal}
            </p>

            <p className="text-[11px] text-[#7085ac] dark:text-slate-400 sm:text-xs">
              Problems solved this year
            </p>
          </div>

          {/* MONTH LABELS */}
          <div
            className="mb-2 grid gap-1"
            style={{
              gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
            }}
          >
            {weeks.map((week, index) => {
              const monthStart = week.find(
                (day) => day.valid && day.key.endsWith("-01")
              );

              const monthName = monthStart
                ? new Date(
                    `${monthStart.key}T00:00:00`
                  ).toLocaleString("en-US", {
                    month: "short",
                  })
                : "";

              return (
                <div
                  key={`month-${index}`}
                  className="min-w-0 whitespace-nowrap text-[11px] font-semibold text-[#7085ac] dark:text-slate-400 sm:text-xs"
                >
                  {monthName}
                </div>
              );
            })}
          </div>

          {/* FULL WIDTH HEATMAP */}
          <div
            className="grid gap-1.5"
            style={{
              gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
            }}
          >
            {weeks.map((week, index) => (
              <div
                key={`week-${index}`}
                className="flex min-w-0 flex-col gap-1"
              >
                {week.map((day) => (
                  <div
                    key={day.key}
                    title={
                      day.valid
                        ? `${day.key}: ${day.count} problems solved`
                        : ""
                    }
                    className={`aspect-square w-full min-w-0 rounded-[2px] transition-colors ${
                      day.valid
                        ? getColor(day.count)
                        : "invisible"
                    }`}
                  />
                ))}
              </div>
            ))}
          </div>

          {/* LEGEND */}
          <div className="mt-4 flex flex-col items-start justify-between gap-2 min-[400px]:flex-row min-[400px]:items-center">

            <span className="text-[11px] text-[#7085ac] dark:text-slate-400 sm:text-xs">
              Daily activity
            </span>

            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-[#7085ac] dark:text-slate-400">
                Less
              </span>

              {[
                "bg-[#edf1fa] dark:bg-slate-800",
                "bg-[#c7d2fe] dark:bg-indigo-950",
                "bg-[#818cf8] dark:bg-indigo-800",
                "bg-[#6366f1] dark:bg-indigo-600",
                "bg-[#3730a3] dark:bg-indigo-400",
              ].map((color, index) => (
                <span
                  key={index}
                  className={`h-3 w-3 shrink-0 rounded-[3px] ${color}`}
                />
              ))}

              <span className="text-[10px] text-[#7085ac] dark:text-slate-400">
                More
              </span>
            </div>

          </div>
        </section>

        {/* RECENT SUBMISSIONS */}
        <section className="min-w-0 rounded-2xl border border-indigo-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">

          <div className="flex flex-col gap-3 min-[420px]:flex-row min-[420px]:items-center min-[420px]:justify-between">

            <div className="min-w-0">
              <h2 className="text-base font-bold text-indigo-950 dark:text-slate-100 sm:text-lg">
                Recent Submissions
              </h2>

              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400 sm:text-xs">
                Your latest coding activity
              </p>
            </div>

            <button
              onClick={() => navigate("/student/submissions")}
              className="flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100 dark:bg-indigo-900/40 dark:text-indigo-300 dark:hover:bg-indigo-900/70 min-[420px]:w-auto"
            >
              View All
              <ArrowRight size={15} />
            </button>

          </div>

          {/* RESPONSIVE TABLE */}
          <div className="mt-4 w-full max-w-full overflow-x-auto rounded-lg">

            <table className="w-full min-w-[620px] text-left text-xs sm:min-w-[650px] sm:text-sm">

              <thead>
                <tr className="border-b border-slate-100 text-[10px] uppercase text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:text-xs">

                  <th className="whitespace-nowrap px-3 py-3 sm:px-4">
                    Problem
                  </th>

                  <th className="whitespace-nowrap px-3 py-3 sm:px-4">
                    Difficulty
                  </th>

                  <th className="whitespace-nowrap px-3 py-3 sm:px-4">
                    Status
                  </th>

                  <th className="whitespace-nowrap px-3 py-3 sm:px-4">
                    Language
                  </th>

                  <th className="whitespace-nowrap px-3 py-3 sm:px-4">
                    Date
                  </th>

                </tr>
              </thead>

              <tbody>
                {submissions.map((item) => (
                  <tr
                    key={item.title}
                    className="border-b border-slate-50 transition hover:bg-indigo-50/50 dark:border-slate-800 dark:hover:bg-slate-800/70"
                  >

                    <td className="whitespace-nowrap px-3 py-3 font-medium text-slate-800 dark:text-slate-100 sm:px-4">
                      {item.title}
                    </td>

                    <td className="whitespace-nowrap px-3 py-3 sm:px-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-medium sm:text-xs ${
                          item.difficulty === "Easy"
                            ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                            : "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                        }`}
                      >
                        {item.difficulty}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-3 py-3 sm:px-4">
                      <span className="flex items-center gap-1.5 font-medium text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 size={14} />
                        {item.status}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-3 py-3 text-slate-600 dark:text-slate-300 sm:px-4">
                      {item.language}
                    </td>

                    <td className="whitespace-nowrap px-3 py-3 text-slate-500 dark:text-slate-400 sm:px-4">
                      {item.date}
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        </section>

      </div>

      {/* EDIT PROFILE MODAL */}
      {showEdit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-3 backdrop-blur-sm sm:p-4">

          <div className="my-auto max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl dark:border-slate-700 dark:bg-slate-900 sm:p-6">

            {/* MODAL HEADER */}
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-base font-bold text-indigo-950 dark:text-slate-100 sm:text-lg">
                Edit Profile
              </h2>

              <button
                onClick={() => setShowEdit(false)}
                aria-label="Close edit profile"
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <X size={19} />
              </button>
            </div>

            {/* FORM FIELDS */}
            <div className="space-y-4">

              {[
                ["name", "Full Name"],
                ["username", "Username"],
                ["role", "Role"],
                ["course", "Course"],
                ["college", "College"],
                ["location", "Location"],
              ].map(([field, label]) => (
                <div key={field}>

                  <label className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300 sm:text-sm">
                    {label}
                  </label>

                  <input
                    type="text"
                    value={editData[field]}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        [field]: e.target.value,
                      })
                    }
                    className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-indigo-400 dark:focus:ring-indigo-900/50 sm:text-sm"
                  />

                </div>
              ))}

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300 sm:text-sm">
                  About Me
                </label>

                <textarea
                  rows="3"
                  value={editData.bio}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      bio: e.target.value,
                    })
                  }
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-indigo-400 dark:focus:ring-indigo-900/50 sm:text-sm"
                />
              </div>

            </div>

            {/* BUTTONS */}
            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end sm:gap-3">

              <button
                onClick={() => setShowEdit(false)}
                className="w-full rounded-xl border border-slate-200 px-5 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 sm:w-auto sm:text-sm"
              >
                Cancel
              </button>

              <button
                onClick={saveProfile}
                className="w-full rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-700 sm:w-auto sm:text-sm"
              >
                Save Changes
              </button>

            </div>
          </div>
        </div>
      )}

    </main>
  );
}
