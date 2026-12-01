import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart2,
  Code2,
  CodeXml,
  Eye,
  EyeOff,
  Trophy,
} from 'lucide-react';

export const SignupPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    collegeEmail: '',
    college: '',
    year: '',
    password: '',
    confirmPassword: '',
  });
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 dark:border-white/10 dark:bg-[#0b0d19] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-400/20';

  const labelClass =
    'mb-1.5 block text-xs font-bold text-slate-800 dark:text-slate-200';

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#fafbff] p-4 font-sans text-slate-900 transition-colors duration-200 selection:bg-indigo-600 selection:text-white dark:bg-[#07090e] dark:text-slate-100 sm:p-6 lg:p-10">
      <CodeXml className="absolute right-23 -top-6 h-72 w-72 text-indigo-100 dark:text-indigo-950/60" />

      <section className="relative z-10 flex w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-indigo-100/70 transition-colors duration-200 dark:border-white/10 dark:bg-[#111321] dark:shadow-black/40  lg:flex-row">
        <div className="flex w-full flex-col bg-white p-6 transition-colors duration-200 dark:bg-[#111321] sm:p-8 lg:w-1/2 lg:p-10">
          <div>
            <Link to="/" className="inline-flex items-center gap-2">
              <CodeXml className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              <span className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                Code<span className="text-indigo-600 dark:text-indigo-400">Judge</span>
              </span>
            </Link>

            <div className="mb-5 mt-7">
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Create your account
              </h1>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Join CodeJudge and start your coding journey.
              </p>
            </div>

            <form
              noValidate
              onSubmit={(event) => event.preventDefault()}
              className="space-y-4"
            >
              <div className="grid gap-4 lg:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className={labelClass}>
                    Full name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="collegeEmail" className={labelClass}>
                    College email
                  </label>
                  <input
                    id="collegeEmail"
                    name="collegeEmail"
                    type="email"
                    placeholder="you@college.edu"
                    autoComplete="email"
                    value={formData.collegeEmail}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="college" className={labelClass}>
                    College / University
                  </label>
                  <input
                    id="college"
                    name="college"
                    type="text"
                    placeholder="Enter college name"
                    autoComplete="organization"
                    value={formData.college}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="year" className={labelClass}>
                    Year of study
                  </label>
                  <select
                    id="year"
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">Select year</option>
                    <option value="1">1st Year</option>
                    <option value="2">2nd Year</option>
                    <option value="3">3rd Year</option>
                    <option value="4">4th Year</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="password" className={labelClass}>
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      autoComplete="new-password"
                      value={formData.password}
                      onChange={handleChange}
                      className={`${inputClass} pr-11`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((previous) => !previous)}
                      aria-label={
                        showPassword ? 'Hide password' : 'Show password'
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-indigo-500 dark:hover:text-indigo-300"
                    >
                      {showPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="confirmPassword" className={labelClass}>
                    Confirm password
                  </label>
                  <div className="relative">
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Re-enter your password"
                      autoComplete="new-password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className={`${inputClass} pr-11`}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword((previous) => !previous)
                      }
                      aria-label={
                        showConfirmPassword
                          ? 'Hide password'
                          : 'Show password'
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-indigo-500 dark:hover:text-indigo-300"
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-[#111321]"
              >
                Create Account
              </button>
            </form>

            <div className="mt-10">
              <div className="relative flex items-center justify-center">
                <div className="w-full border-t border-slate-200 dark:border-slate-700" />
                <span className="absolute bg-white px-3 text-xs text-slate-400 dark:bg-[#111321]">
                  or
                </span>
              </div>

              <p className="mt-5 text-center text-sm text-slate-500 dark:text-slate-400">
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  Log in
                </Link>
              </p>
            </div>
          </div>
        </div>

        <aside className="relative flex w-full flex-col justify-between overflow-hidden bg-[#f5f4fe] p-6 transition-colors duration-200 dark:bg-[#171a2a] sm:p-10 lg:w-1/2 lg:p-12">
          <div className="pointer-events-none absolute right-0 top-0 h-56 w-56 rounded-full bg-indigo-100/60 blur-2xl dark:bg-indigo-500/10" />

          <div className="relative z-10">
            <span className="inline-flex items-center rounded-full border border-indigo-200 bg-white/70 px-3 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-400/20 dark:bg-indigo-400/10 dark:text-indigo-300">
              Practice. Learn. Improve.
            </span>
            <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight text-[#1e1b4b] dark:text-white sm:text-4xl">
              Your next coding chapter starts here
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Set up your student profile and get ready to build skills through
              hands-on practice and friendly competition.
            </p>

            <div className="mt-8 flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-300">
                  <Code2 className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    Learn by solving
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    Practice problems and strengthen your coding fundamentals.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-300">
                  <Trophy className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    Take on challenges
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    Join contests and measure your skills against new problems.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-300">
                  <BarChart2 className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    See your progress
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    Keep track of your learning and celebrate every milestone.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 relative z-10 border-t border-indigo-100/80 pt-6 dark:border-slate-700">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              A focused space to practice, grow, and go further.
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
};
