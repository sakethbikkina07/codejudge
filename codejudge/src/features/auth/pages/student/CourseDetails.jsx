
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

import {
  ArrowLeft,
  Play,
  BookOpen,
  BoxesLinked,
  ChevronRight,
  CheckCircle,
  FileText,
  Video,
  ClipboardCheck,
  Award,
  Lock
} from 'lucide-react';

import { coursesData } from './CourseData';
import {motion} from 'framer-motion';

const CourseDetails = () => {

  const { id } = useParams();

  const navigate = useNavigate();

  // URL lo unna ID tho course ni find chestham
  const course = coursesData.find(
    (item) => item.id === Number(id)
  );

  // Course dorakakapothe
  if (!course) {
    return <p>Course not found!</p>;
  }

  return (

    <div className="space-y-6">

      {/* Back Button */}

      <button
        onClick={() => navigate('/student/courses')}
        className="flex items-center gap-2 text-sm text-indigo-600"
      >
        <ArrowLeft size={18} />
        Back to Courses
      </button>


      {/* Course Information */}
      
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:bg-slate-900 dark:border-slate-800">

        {/* Main Layout */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

          {/* Left Side - Course Details */}
          <div className="flex-1">

            {/* Category */}
            <span className="inline-block rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-600">
              {course.category}
            </span>

            {/* Course Name */}
            <h1 className="mt-4 text-3xl font-bold text-indigo-600 dark:text-white">
              {course.name}
            </h1>

            {/* Description */}
            <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
              {course.courseData}
            </p>

            {/* Course Information */}
            <div className="mt-4 flex flex-wrap items-center gap-5 text-sm text-slate-500">

              <span>20 modules · 46 lessons</span>

              <span>By SAC</span>

            </div>

          </div>


          {/* Right Side - Progress and Button */}
          <div className="flex flex-row md:flex-col items-center justify-between md:justify-center gap-5 md:gap-4">

            {/* Progress Circle */}
            <div className="text-center">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-[5px] border-slate-200 dark:border-slate-700">

                <span className="text-sm font-bold text-slate-800 dark:text-white">
                  0%
                </span>

              </div>

              <p className="mt-3 text-sm font-semibold text-slate-700 dark:text-white">
                0/46 lessons
              </p>

              <p className="text-xs text-slate-400">
                Completed
              </p>

            </div>

            {/* Start Course Button */}
            <button className="flex items-center gap-2 rounded-full bg-indigo-700 px-5 py-3 text-sm font-semibold text-white hover:bg-cyan-800 transition">

              <Play size={16} />
              Start Course

            </button>

          </div>

        </div>

      </div>


      {/* Overview Cards */}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* LEFT SIDE */}
        <div className="lg:col-span-2 space-y-4">


          {/* What You'll Learn and Requirements */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">


            {/* What You'll Learn */}

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:bg-slate-900 dark:border-slate-800">

              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                What You'll Learn
              </h3>

              <div className="space-y-3">

                {course.whatYouWillLearn?.map((item, index) => (

                  <div key={index} className="flex items-start gap-2">

                    <CheckCircle
                      size={16}
                      className="text-indigo-600 shrink-0 mt-0.5"
                    />

                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      {item}
                    </p>

                  </div>

                ))}

              </div>

            </div>


            {/* Requirements */}

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:bg-slate-900 dark:border-slate-800">

              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                Requirements
              </h3>

              <div className="space-y-3">

                {course.requirements?.map((item, index) => (

                  <div key={index} className="flex items-start gap-2">

                    <ChevronRight
                      size={16}
                      className="text-slate-400 shrink-0 mt-0.5"
                    />

                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      {item}
                    </p>

                  </div>

                ))}

              </div>

            </div>

          </div>


          {/* About Course */}

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:bg-slate-900 dark:border-slate-800">

            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
              About
            </h3>

            <div className="space-y-5">

              {/* Description */}
              <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
                {course.about?.description}
              </p>


              {/* Salient Features */}

              <div>

                <h4 className="font-semibold text-sm text-slate-800 dark:text-white mb-3">
                  Salient Features of the Course
                </h4>

                <div className="space-y-2">

                  {course.about?.salientFeatures?.map((item, index) => (

                    <div key={index} className="flex items-start gap-2">

                      <CheckCircle
                        size={15}
                        className="text-indigo-600 shrink-0 mt-0.5"
                      />

                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        {item}
                      </p>

                    </div>

                  ))}

                </div>

              </div>


              {/* Course Objective */}

              <div>

                <h4 className="font-semibold text-sm text-slate-800 dark:text-white mb-2">
                  Course Objective
                </h4>

                <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
                  {course.about?.courseObjective}
                </p>

              </div>


              {/* Topics Covered */}

              <div>

                <h4 className="font-semibold text-sm text-slate-800 dark:text-white mb-3">
                  Topics Covered in This Course
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                  {course.about?.topicsCovered?.map((item, index) => (

                    <div key={index} className="flex items-start gap-2">

                      <span className="flex h-5 w-5  items-center justify-center rounded-full bg-indigo-50 text-xs font-semibold text-indigo-600 dark:bg-indigo-950">
                        {index +1}
                      </span>

                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        {item}
                      </p>

                    </div>

                  ))}

                </div>

              </div>


              {/* Learning Outcomes */}

              <div>

                <h4 className="font-semibold text-sm text-slate-800 dark:text-white mb-2">
                  Learning Outcomes
                </h4>

                <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
                  {course.about?.learningOutcomes}
                </p>

              </div>


              {/* Who This Course Is For */}

              <div>

                <h4 className="font-semibold text-sm text-slate-800 dark:text-white mb-2">
                  Who This Course Is For
                </h4>

                <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
                  {course.about?.whoThisCourseIsFor}
                </p>

              </div>

            </div>

          </div>

        </div>


        {/* RIGHT SIDE */}

        <div className="space-y-4">


          {/* Completion Certificate */}

          <div className="rounded-xl bg-slate-800 p-5 text-white shadow-sm">

            <div className="flex items-center gap-2 mb-3">

              <Award size={18} />

              <h3 className="text-sm font-semibold">
                Completion Certificate
              </h3>

            </div>

            <p className="text-xs leading-5 text-slate-300 mb-4">
              Complete all course lessons and assessments to unlock your verified certificate.
            </p>

            <div className="rounded-lg bg-slate-700 border border-slate-600 p-2.5 flex items-center justify-center gap-2 text-xs text-slate-300">

              <Lock size={14} />
              Locked (Complete 100%)

            </div>

            <button
              disabled
              className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-700 p-2.5 text-xs text-slate-400 cursor-not-allowed flex items-center justify-center gap-2"
            >

              <Award size={14} />
              Preview Certificate

            </button>

          </div>


          {/* Includes */}

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:bg-slate-900 dark:border-slate-800">

            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-5">
              Includes
            </h3>

            <div className="space-y-4">

              {course.includes?.map((item, index) => (

                <div key={index} className="flex items-center gap-3">

                  <CheckCircle
                    size={17}
                    className="text-indigo-600 shrink-0"
                  />

                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {item}
                  </p>

                </div>

              ))}

            </div>


            {/* Course Breakdown */}

            <div className="mt-7 border-t border-slate-200 dark:border-slate-700 pt-5">

              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                Course Breakdown
              </h3>

              <div className="space-y-4">

                {/* What You'll Learn */}

                <div>

                  <div className="flex items-center justify-between text-xs mb-2">

                    <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">

                      <BookOpen size={14} />
                      Learning Outcomes

                    </span>

                    <span className="font-semibold text-slate-500">
                      {course.whatYouWillLearn?.length || 0}
                    </span>

                  </div>

                  <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-700">

                    <div
                      className="h-1.5 rounded-full bg-indigo-600"
                      style={{ width: '100%' }}
                    />

                  </div>

                </div>


                {/* Topics */}

                <div>

                  <div className="flex items-center justify-between text-xs mb-2">

                    <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">

                      <BoxesLinked size={14} />
                      Topics Covered

                    </span>

                    <span className="font-semibold text-slate-500">
                      {course.about?.topicsCovered?.length || 0}
                    </span>

                  </div>

                  <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-700">

                    <div
                      className="h-1.5 rounded-full bg-indigo-600"
                      style={{ width: '100%' }}
                    />

                  </div>

                </div>


                {/* Includes */}

                <div>

                  <div className="flex items-center justify-between text-xs mb-2">

                    <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">

                      <FileText size={14} />
                      Course Materials

                    </span>

                    <span className="font-semibold text-slate-500">
                      {course.includes?.length || 0}
                    </span>

                  </div>

                  <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-700">

                    <div
                      className="h-1.5 rounded-full bg-indigo-600"
                      style={{ width: '100%' }}
                    />

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

};

export default CourseDetails;
