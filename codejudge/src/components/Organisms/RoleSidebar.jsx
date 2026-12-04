
import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  GraduationCap,
  Shield,
  ArrowRight,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Menu,
  LaptopMinimalCheck,
  X,
  Podium,
  LogOut,
  Moon,
  Sun,
  ClipboardCheck,
} from 'lucide-react';

import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export const RoleSidebar = () => {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const role =
    user?.role === 'admin' || pathname.startsWith('/admin')
      ? 'admin'
      : user?.role || 'student';

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/', { replace: true });
  };

  const configs = {
    admin: {
      title: 'Admin Panel',
      color: 'text-indigo-600',
      badge: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300',
      icon: Shield,
      brandColor: 'bg-indigo-600',
      activeColor: 'bg-indigo-600',
      hoverColor: 'hover:text-indigo-600',
      workspaceColor: 'text-indigo-300',
      workspace: 'Administration',
      links: [
        { label: 'Admin Dashboard', href: '/admin', icon: LayoutDashboard },
        { label: 'Manage Users', href: '/admin/users', icon: Users },
      ],
    },

    student: {
      title: 'Code Judge',
      color: 'text-indigo-600',
      badge: 'bg-indigo-100 text-indigo-700',
      icon: GraduationCap,
      brandColor: 'bg-indigo-600',
      activeColor: 'bg-indigo-600',
      hoverColor: 'hover:text-indigo-600',
      workspaceColor: 'text-indigo-300',
      workspace: 'Workspace',
      links: [
        { label: 'Dashboard', href: '/student', icon: LayoutDashboard },
        { label: 'Problems', href: '/student/problems', icon: BookOpen },
        { label: 'Courses', href: '/student/courses', icon:  LaptopMinimalCheck  },
        { label: 'Assessment', href: '/student/Assessment', icon: ClipboardCheck  },
        { label: 'Contests', href: '/student/contests', icon: Users },
        { label: 'Submissions', href: '/student/submissions', icon: BookOpen },
        {label: 'Leader Board', href:'/student/leaderboard', icon: Podium },
        { label: 'Profile', href: '/student/profile', icon: GraduationCap },
        
      ],
    },

    mentor: {
      title: 'Mentor Console',
      color: 'text-amber-600',
      badge: 'bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300',
      icon: Sparkles,
      brandColor: 'bg-amber-600',
      activeColor: 'bg-amber-600',
      hoverColor: 'hover:text-amber-600',
      workspaceColor: 'text-amber-300',
      workspace: 'Workspace',
      links: [
        { label: 'Mentor Dashboard', href: '/mentor', icon: LayoutDashboard },
        { label: 'My Students', href: '/mentor/students', icon: Users },
      ],
    },
  };

  const current = configs[role] || configs.student;
  const BrandIcon = current.icon;

  return (
    <>
      {/* Mobile Menu Button */}
      {!mobileOpen && (
        <button
          onClick={() => setMobileOpen(true)}
          className={`fixed top-2 left-2 z-[60] flex h-10 w-10 items-center justify-center rounded-lg ${current.brandColor} text-white shadow-lg md:hidden`}
        >
          <Menu size={22} />
        </button>
      )}

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-50 bg-black/50 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed md:sticky
          left-0 top-0 z-50
          flex h-screen shrink-0 flex-col
          bg-white dark:bg-[#0b0e14]
          border-r border-slate-200 dark:border-slate-800
          transition-all duration-300 ease-in-out
          ${collapsed ? 'md:w-20' : 'md:w-64'}
          w-64
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
          md:translate-x-0
        `}
      >

        {/* Logo Section */}
        <div className="flex items-center gap-3 px-4 py-5 min-h-[85px]">

          {/* Logo Icon */}
          <div className={`shrink-0 rounded-xl ${current.brandColor} p-2.5 text-white shadow-lg`}>
            <BrandIcon size={23} />
          </div>

          {/* Logo Text */}
          <div
            className={`
              min-w-0 flex-1 whitespace-nowrap
              transition-all duration-300 ease-in-out
              ${collapsed
                ? 'md:w-0 md:flex-none md:opacity-0 md:overflow-hidden'
                : 'opacity-100'
              }
            `}
          >
            <h1 className="text-lg md:text-xl font-extrabold tracking-tight">
              {current.title}
            </h1>

            <p className={`text-xs ${role === 'admin' ? 'text-indigo-400' : 'text-indigo-400'} whitespace-nowrap`}>
              {role === 'admin' ? 'Manage your platform' : 'Practice. Improve. Achieve.'}
            </p>
          </div>

          {/* Mobile Close Button */}
          <button
            onClick={() => setMobileOpen(false)}
            className="shrink-0 ml-auto text-slate-500 hover:text-indigo-600 md:hidden"
          >
            <X size={20} />
          </button>

        </div>

        {/* Workspace */}
        <p
          className={`
            mb-3 px-5 text-[10px] font-bold uppercase
            tracking-[2px] ${current.workspaceColor}
            whitespace-nowrap overflow-hidden
            transition-all duration-300
            ${collapsed
              ? 'h-0 opacity-0 mb-0'
              : 'h-4 opacity-100'
            }
          `}
        >
          {current.workspace}
        </p>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 p-3">

          {current.links.map((link) => {
            const Icon = link.icon;

            return (
              <NavLink
                key={link.href}
                to={link.href}
                end={
                  link.href === '/student' ||
                  link.href === '/admin' ||
                  link.href === '/mentor'
                }
                title={collapsed ? link.label : ''}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm md:text-[13px] font-semibold transition-all duration-300 ease-in-out ${
                    isActive
                      ? `translate-x-0.5 ${current.activeColor} text-white shadow-md`
                      : `text-slate-500 hover:translate-x-0.5 ${current.hoverColor}`
                  }`
                }
              >

                <Icon className="h-5 w-5 shrink-0" />

                {/* Navigation Label */}
                <div
                  className={`
                    flex items-center justify-between
                    overflow-hidden whitespace-nowrap
                    transition-all duration-300 ease-in-out
                    ${collapsed
                      ? 'w-0 opacity-0'
                      : 'flex-1 opacity-100'
                    }
                  `}
                >
                  <span>{link.label}</span>

                  <ArrowRight
                    size={14}
                    className="ml-auto shrink-0 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                  />
                </div>

              </NavLink>
            );
          })}

        </nav>

        {/* Theme and Logout */}
        <div className="space-y-3 px-3 pb-4">
          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            onClick={toggleTheme}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {isDark ? (
              <Moon className="h-5 w-5 shrink-0 text-indigo-500 dark:text-indigo-300" />
            ) : (
              <Sun className="h-5 w-5 shrink-0 text-amber-500" />
            )}
            <span
              className={`min-w-0 flex-1 whitespace-nowrap ${
                collapsed ? 'md:hidden' : ''
              }`}
            >
              {isDark ? 'Dark Mode' : 'Light Mode'}
            </span>
            <span
              aria-hidden="true"
              className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                isDark ? 'bg-indigo-600' : 'bg-slate-300 dark:bg-slate-600'
              } ${collapsed ? 'md:hidden' : ''}`}
            >
              <span
                className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                  isDark ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </span>
          </button>

          <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
            <button
              type="button"
              onClick={handleLogout}
              title={collapsed ? 'Logout' : undefined}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30"
            >
              <LogOut className="h-5 w-5 shrink-0" />
              <span
                className={`whitespace-nowrap ${
                  collapsed ? 'md:hidden' : ''
                }`}
              >
                Logout
              </span>
            </button>
          </div>
        </div>

        {/* Desktop Collapse Arrow */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`
            hidden md:flex
            absolute top-2 -right-3
            z-[60]
            h-7 w-7
            items-center justify-center
            rounded-full
            ${current.brandColor} text-white
            shadow-lg
            border-2 border-white
            dark:border-[#0b0e14]
            hover:brightness-110
            transition-all duration-300
          `}
        >
          {collapsed
            ? <ChevronRight size={17} />
            : <ChevronLeft size={17} />
          }
        </button>

      </aside>
    </>
  );
};
