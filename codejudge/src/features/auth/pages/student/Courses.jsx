
import React, { useState } from 'react';
import {
  Search,
  LaptopMinimalCheck
} from 'lucide-react';

export const Courses = () => {

  const [search, setSearch] = useState("");

  // Selected category ni store cheyyadaniki
  const [selectedCategory, setSelectedCategory] = useState("All");

  const courses = [
    {
      id: 1,
      name: "React JS",
      description: "Learn React from basics to advanced.",
      category: "Frontend"
    },
    {
      id: 2,
      name: "Java Programming",
      description: "Learn Java programming.",
      category: "Programming"
    },
    {
      id: 3,
      name: "Python",
      description: "Learn Python programming.",
      category: "Programming"
    },
    {
      id: 4,
      name: "HTML and CSS",
      description: "Learn frontend development.",
      category: "Frontend"
    },
    {
      id: 5,
      name: "Number System",
      description: "Learn basic aptitude concepts.",
      category: "Aptitude"
    },
    {
      id: 6,
      name: "Time and Work",
      description: "Practice aptitude problems.",
      category: "Aptitude"
    }
  ];

  // Search + Category filter
  const filteredCourses = courses.filter((course) => {

    const matchesSearch = course.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      course.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Category buttons
  const categories = ["All", "Frontend", "Programming", "Aptitude"];

  return (
    <div className="font-sans space-y-6 dark:bg-slate-950">

      <div className="top">

        <div>
          <p className="text-xs font-medium tracking-wide text-slate-500 dark:text-slate-400">
            Improve your knowledge
          </p>

          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-800 dark:text-slate-100">
            My Course
          </h1>

          <p className="mt-1.5 text-sm font-normal text-slate-500 dark:text-slate-400">
            Learn new courses.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-3 mt-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">

          {/* Search Bar */}

          <div className="relative">

            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

            <input
              type="text"
              placeholder="Search courses by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm font-normal text-slate-700 placeholder:text-slate-400 transition focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-800 dark:focus:ring-indigo-900/50"
            />

          </div>

          {/* Category Buttons */}

          <div className="flex flex-wrap gap-2 mt-4">

            {categories.map((category) => (

              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-all duration-200
                  ${
                    selectedCategory === category
                      ? 'bg-indigo-500 text-white shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 dark:hover:text-indigo-400'
                     }`}
              >
                {category}
              </button>

            ))}

          </div>

        </div>
      </div>

      {/* Course Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">

        {filteredCourses.map((course) => (

          <div
            key={course.id}
            className="border-l-3 border-indigo-600  drop-shadow-sm rounded-xl  bg-white p-5 shadow-sm dark:bg-slate-800 dark:border-slate-700 "
          >
            <div className='flex justify-between'>

          
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">
              {course.name}
            </h3>
               <LaptopMinimalCheck className='text-indigo-600' />
            </div>

            <p className="text-sm text-slate-500 mt-2 dark:text-slate-400">
              {course.description}
            </p>

            <p className="text-xs text-indigo-600 mt-3 dark:text-indigo-400">
              {course.category}
            </p>

            <button className="mt-4 text-xs rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700">
              View Course
            </button>

          </div>

        ))}

      </div>

      {/* No course found */}

      {filteredCourses.length === 0 && (

        <p className="text-center text-slate-500 mt-8">
          No courses found!
        </p>

      )}

    </div>
  );
};
