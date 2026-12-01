import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Code2,
  Mail,
  Lock,
  Eye,
  EyeOff,
  BarChart2,
  Trophy,
  CodeXml,
} from 'lucide-react';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden p-4 font-sans text-slate-900 transition-colors duration-200 selection:bg-indigo-600 selection:text-white dark:bg-[#07090e] dark:text-slate-100 sm:p-6 lg:p-10">
      <div className="absolute -top-6 right-23 text-indigo-100 dark:text-indigo-950/60">
        <CodeXml className="w-72 h-72" />
      </div>

      <div className="relative z-10 flex w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-indigo-100/70 transition-colors duration-200 dark:border-white/10 dark:bg-[#111321] dark:shadow-black/40 lg:flex-row">
        <div className="flex w-full flex-col justify-between bg-white p-6 transition-colors duration-200 dark:bg-[#111321] sm:p-10 lg:w-1/2 lg:p-12">
          <div>
            <Link to="/" className="inline-flex items-center gap-2 group">
              <div className="flex items-center text-indigo-600 dark:text-indigo-400">
                <CodeXml className="w-6 h-6" />
              </div>
              <span className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                Code<span className="text-indigo-600 dark:text-indigo-400">Judge</span>
              </span>
            </Link>

            <div className="mt-8">
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Welcome Back!
              </h1>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Log in to continue your coding journey.
              </p>
            </div>

            <form
              noValidate
              onSubmit={(event) => event.preventDefault()}
              className="mt-6 flex flex-col gap-4"
            >
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="email"
                  className="text-xs font-bold text-slate-800 dark:text-slate-200"
                >
                  Email Address
                </label>
                <div className="relative flex items-center">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    autoComplete="email"
                    className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 transition focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-100 dark:border-white/10 dark:bg-[#0b0d19] dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-400/20"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="password"
                  className="text-xs font-bold text-slate-800 dark:text-slate-200"
                >
                  Password
                </label>
                <div className="relative flex items-center">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-10 text-sm text-slate-800 placeholder-slate-400 transition focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-100 dark:border-white/10 dark:bg-[#0b0d19] dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-400/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 p-1 text-slate-400 transition hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between mt-1 text-xs">
                <label className="flex cursor-pointer select-none items-center gap-2 text-slate-600 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded-md border-slate-300 accent-indigo-600 focus:ring-indigo-500 dark:border-slate-600"
                  />
                  <span>Remember me</span>
                </label>

                <button
                  type="button"
                  className="font-bold text-indigo-600 hover:text-indigo-700 hover:underline dark:text-indigo-400 dark:hover:text-indigo-300"
                >
                  Forgot password?
                </button>
              </div>

              <Link
                to="/student"
                className="mt-2 flex w-full items-center justify-center rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/30 transition-all hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-white active:scale-[0.99] dark:focus:ring-offset-[#111321]"
              >
                Log In
              </Link>
            </form>
          </div>

          <div className="">
            <div className="relative flex items-center justify-center">
              <div className="w-full border-t border-slate-200 dark:border-slate-700" />
              <span className="absolute bg-white px-3 text-xs text-slate-400 dark:bg-[#111321]">
                or
              </span>
            </div>

            <div className="mt-5 flex justify-center text-sm text-slate-500 dark:text-slate-400">
              Don't have an account?{' '}
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 font-semibold text-indigo-600 transition hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
              >
                <span>Sign up</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="relative flex w-full flex-col justify-between overflow-hidden bg-[#f5f4fe] p-6 transition-colors duration-200 dark:bg-[#171a2a] sm:p-10 lg:w-1/2 lg:p-12">
          <div className="pointer-events-none absolute right-0 top-0 h-52 w-52 rounded-full bg-indigo-100/60 blur-2xl dark:bg-indigo-500/10" />

          <div className="relative z-10">
            <h2 className="text-3xl font-black leading-tight tracking-tight text-[#1e1b4b] dark:text-white sm:text-4xl">
              Your learning journey <br className="hidden sm:inline" />
              starts here
            </h2>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
              Access your courses, assignments, and track your progress.
              Everything you need to succeed in one place.
            </p>

            <div className="mt-8 flex flex-col gap-8">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-300">
                  <Code2 className="w-6 h-6" />
                </div>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 sm:text-sm">
                  Access contests and practice problems
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-300">
                  <BarChart2 className="w-6 h-6" />
                </div>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 sm:text-sm">
                  Track your progress and performance
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-300">
                  <Trophy className="w-6 h-6" />
                </div>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 sm:text-sm">
                  Compete with other coders
                </span>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-10 flex items-center justify-around border-t border-indigo-100/80 pt-6 dark:border-slate-700">
            <div className="flex flex-col">
              <span className="text-lg font-black text-slate-900 dark:text-white sm:text-xl">
                10k+
              </span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Students
              </span>
            </div>

            <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />

            <div className="flex flex-col">
              <span className="text-lg font-black text-slate-900 dark:text-white sm:text-xl">
                500+
              </span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Courses
              </span>
            </div>

            <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />

            <div className="flex flex-col">
              <span className="text-lg font-black text-slate-900 dark:text-white sm:text-xl">
                24/7
              </span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Support
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};