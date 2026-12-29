"use client";

import { useEffect, useMemo, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import {
  Atom,
  Award,
  BookOpen,
  CalendarDays,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Clock3,
  Code2,
  GraduationCap,
  Laptop,
  Lightbulb,
  MoreHorizontal,
  Music2,
  Palette,
  PenLine,
  Search,
  Sparkles,
  TrendingUp,
  Users,
  Video,
} from "lucide-react";

const TOP_COURSE_ICONS = {
  video: Video,
  code: Code2,
  camera: Camera,
  palette: Palette,
  music: Music2,
};

const COURSE_ICONS = {
  shield: Award,
  palette: Palette,
  atom: Atom,
  pen: PenLine,
  star: Award,
};

function downloadCsv(filename, rows) {
  if (!rows?.length) return;

  const headers = Object.keys(rows[0]);

  const escapeValue = (value) =>
    `"${String(value ?? "").replaceAll('"', '""')}"`;

  const csv = [
    headers.map(escapeValue).join(","),
    ...rows.map((row) =>
      headers.map((header) => escapeValue(row[header])).join(",")
    ),
  ].join("\n");

  const blob = new Blob(["\uFEFF", csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = filename;

  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function CardActions({ onDownload }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="More options"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="h-9 w-9 text-[#A5A2AD] hover:bg-[#F4F3F8] hover:text-[#7367F0]"
      >
        <MoreHorizontal className="h-5 w-5" />
      </Button>

      {open && (
        <div className="absolute right-0 top-full z-30 mt-1 min-w-[180px] rounded-lg border border-[#E7E6EB] bg-white p-1.5 shadow-[0_8px_24px_rgba(47,43,61,0.14)]">
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              onDownload();
              setOpen(false);
            }}
            className="h-10 w-full justify-start px-3 text-[13px] font-medium text-[#6F6B7D] hover:bg-[#F5F4FF] hover:text-[#7367F0]"
          >
            Download report
          </Button>
        </div>
      )}
    </div>
  );
}

function TimeRing({ label }) {
  const radius = 47;
  const circumference = 2 * Math.PI * radius;

  const segments = [0.34, 0.27, 0.23, 0.16];
  const colors = ["#28C76F", "#42D69B", "#72E2B3", "#B5F1D7"];

  let offset = 0;

  return (
    <div className="relative h-[138px] w-[138px] shrink-0">
      <svg
        viewBox="0 0 120 120"
        className="h-full w-full -rotate-90"
        aria-label={`${label} spent`}
      >
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="#EAF8F1"
          strokeWidth="12"
        />

        {segments.map((segment, index) => {
          const dash = circumference * segment;
          const currentOffset = offset;

          offset += dash;

          return (
            <circle
              key={index}
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke={colors[index]}
              strokeWidth="12"
              strokeDasharray={`${dash - 2} ${circumference - dash + 2}`}
              strokeDashoffset={-currentOffset}
              strokeLinecap="butt"
            />
          );
        })}
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[19px] font-bold text-[#4B465C]">
          {label}
        </span>
        <span className="text-[12px] font-medium text-[#A5A2AD]">
          Total
        </span>
      </div>
    </div>
  );
}

function ProgressRing({ value, color, size = 52 }) {
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const dash = (value / 100) * circumference;

  return (
    <div
      className="relative shrink-0"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 48 48" className="h-full w-full -rotate-90">
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="#F0EFF4"
          strokeWidth="4"
        />

        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeDasharray={`${dash} ${circumference - dash}`}
          strokeLinecap="round"
        />
      </svg>

      <span className="absolute inset-0 flex items-center justify-center text-[12px] font-semibold text-[#4B465C]">
        {value}%
      </span>
    </div>
  );
}

function LoadingDashboard() {
  return (
    <div className="space-y-6 p-1">
      <div className="h-40 animate-pulse rounded-xl bg-[#F0EFF5]" />

      <div className="grid gap-6 xl:grid-cols-12">
        <div className="h-[370px] animate-pulse rounded-xl bg-[#F0EFF5] xl:col-span-8" />
        <div className="h-[370px] animate-pulse rounded-xl bg-[#F0EFF5] xl:col-span-4" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-[350px] animate-pulse rounded-xl bg-[#F0EFF5]"
          />
        ))}
      </div>
    </div>
  );
}

function AcademyDashboardContent({ data }) {
  const [activeTopic, setActiveTopic] = useState(null);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [registered, setRegistered] = useState(false);
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCourses, setSelectedCourses] = useState([]);

  const pageSize = 5;

  const filteredCourses = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    if (!normalized) return data.courses;

    return data.courses.filter((course) =>
      [course.name, course.instructor].some((value) =>
        value.toLowerCase().includes(normalized)
      )
    );
  }, [data.courses, query]);

  const pageCount = Math.max(
    1,
    Math.ceil(filteredCourses.length / pageSize)
  );

  const visibleCourses = filteredCourses.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const visibleIds = visibleCourses.map((course) => course.id);

  const allVisibleSelected =
    visibleIds.length > 0 &&
    visibleIds.every((id) => selectedCourses.includes(id));

  const toggleCourse = (id) => {
    setSelectedCourses((current) =>
      current.includes(id)
        ? current.filter((courseId) => courseId !== id)
        : [...current, id]
    );
  };

  const toggleVisibleCourses = () => {
    setSelectedCourses((current) => {
      if (allVisibleSelected) {
        return current.filter((id) => !visibleIds.includes(id));
      }

      return [...new Set([...current, ...visibleIds])];
    });
  };

  const downloadCourses = () => {
    downloadCsv(
      "academy-courses.csv",
      filteredCourses.map((course) => ({
        Course: course.name,
        Instructor: course.instructor,
        Duration: course.duration,
        Progress: `${course.progress}%`,
        Lessons: `${course.completedLessons}/${course.totalLessons}`,
        Students: course.students,
        Assignments: course.assignments,
        Videos: course.videos,
      }))
    );
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Welcome and overview */}
      <section className="grid gap-6 rounded-xl bg-white px-6 py-6 shadow-[0_2px_12px_rgba(47,43,61,0.06)] md:px-8 md:py-7 xl:grid-cols-[minmax(0,1.75fr)_minmax(350px,1fr)]">
        <div className="flex min-w-0 flex-col justify-between gap-7">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-[24px] font-semibold tracking-[-0.6px] text-[#4B465C] sm:text-[27px]">
                Welcome back, Felicia
              </h1>
              <span className="text-[25px]" role="img" aria-label="waving hand">
                👋🏻
              </span>
            </div>

            <p className="mt-2 max-w-[600px] text-[14px] leading-6 text-[#8A8795]">
              Your progress this week is awesome. Let&apos;s keep it up and get
              a lot of points rewarded!
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-xl bg-[#EEEAFE] text-[#7367F0]">
                <Laptop className="h-7 w-7" />
              </div>

              <div>
                <p className="text-[13px] font-medium text-[#8A8795]">
                  Hours Spent
                </p>
                <p className="mt-1 text-[24px] font-semibold leading-none text-[#7367F0]">
                  {data.overview.hoursSpent}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-xl bg-[#DFF8F8] text-[#20B8C2]">
                <Lightbulb className="h-7 w-7" />
              </div>

              <div>
                <p className="text-[13px] font-medium text-[#8A8795]">
                  Test Results
                </p>
                <p className="mt-1 text-[24px] font-semibold leading-none text-[#20B8C2]">
                  {data.overview.testResults}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-xl bg-[#FFF0DF] text-[#FF9F43]">
                <Award className="h-7 w-7" />
              </div>

              <div>
                <p className="text-[13px] font-medium text-[#8A8795]">
                  Courses Completed
                </p>
                <p className="mt-1 text-[24px] font-semibold leading-none text-[#FF9F43]">
                  {data.overview.coursesCompleted}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-5 border-t border-[#E9E8ED] pt-6 xl:border-l xl:border-t-0 xl:pl-8 xl:pt-0">
          <div className="min-w-0">
            <p className="text-[18px] font-semibold text-[#4B465C]">
              Time spendings
            </p>

            <p className="mt-1 text-[14px] text-[#A5A2AD]">
              Weekly report
            </p>

            <p className="mt-4 whitespace-nowrap text-[27px] font-semibold tracking-[-0.6px] text-[#4B465C]">
              {data.overview.totalTime}
            </p>

            <Badge className="mt-2 border-0 bg-[#E4F8EF] px-3 py-1.5 text-[12px] font-semibold text-[#28C76F] hover:bg-[#E4F8EF]">
              <TrendingUp className="mr-1 h-3.5 w-3.5" />
              {data.overview.timeChange}
            </Badge>
          </div>

          <TimeRing label={data.overview.timeHours} />
        </div>
      </section>

      {/* Topics and instructors */}
      <section className="grid gap-6 xl:grid-cols-12">
        <Card className="overflow-visible border-0 shadow-[0_2px_12px_rgba(47,43,61,0.07)] xl:col-span-8">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 px-6 pb-4 pt-6">
            <CardTitle className="text-[19px] font-semibold text-[#4B465C]">
              Topic you are interested in
            </CardTitle>

            <CardActions
              onDownload={() =>
                downloadCsv(
                  "academy-topics.csv",
                  data.topics.map((topic) => ({
                    Topic: topic.name,
                    Interest: `${topic.value}%`,
                    Projects: topic.projects,
                  }))
                )
              }
            />
          </CardHeader>

          <CardContent className="px-6 pb-7 pt-2">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(260px,0.85fr)]">
              <div className="min-w-0">
                <div className="relative space-y-[12px] pb-8 pt-1">
                  {data.topics.map((topic) => (
                    <div
                      key={topic.id}
                      className="group relative flex h-[34px] items-center gap-3"
                      tabIndex={0}
                      onMouseEnter={() => setActiveTopic(topic.id)}
                      onMouseLeave={() => setActiveTopic(null)}
                      onFocus={() => setActiveTopic(topic.id)}
                      onBlur={() => setActiveTopic(null)}
                    >
                      <span className="w-6 shrink-0 text-[12px] font-medium text-[#A5A2AD]">
                        {topic.rank}
                      </span>

                      <div className="relative h-[32px] min-w-0 flex-1 border-b border-dashed border-[#F0EFF4]">
                        <div className="absolute inset-y-0 left-0 flex w-full items-center">
                          <div
                            className="flex h-[29px] min-w-[84px] items-center justify-center rounded-r-md px-3 text-[12px] font-semibold text-white shadow-sm transition-all duration-300 group-hover:brightness-110"
                            style={{
                              width: `${(topic.value / 40) * 100}%`,
                              backgroundColor: topic.color,
                            }}
                          >
                            {topic.name}
                          </div>
                        </div>

                        {activeTopic === topic.id && (
                          <div className="absolute bottom-[calc(100%+9px)] left-1/2 z-20 min-w-[170px] -translate-x-1/2 rounded-lg bg-[#2F2B3D] px-3.5 py-2.5 text-white shadow-xl">
                            <p className="text-[12px] font-medium text-white/70">
                              Interest level
                            </p>

                            <p className="mt-1 text-[16px] font-semibold">
                              {topic.name}: {topic.value}%
                            </p>

                            <p className="mt-1 text-[11px] text-white/70">
                              {topic.projects} active learning projects
                            </p>

                            <span className="absolute left-1/2 top-full -translate-x-1/2 border-[6px] border-transparent border-t-[#2F2B3D]" />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}

                  <div className="absolute bottom-0 left-9 right-1 flex justify-between text-[11px] text-[#A5A2AD]">
                    {[0, 5, 10, 15, 20, 25, 30, 35, 40].map((tick) => (
                      <span key={tick}>{tick}%</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 content-center gap-x-6 gap-y-6 lg:pl-2">
                {data.topics.map((topic) => (
                  <div
                    key={topic.id}
                    className="flex min-w-0 items-start gap-2.5"
                  >
                    <span
                      className="mt-1.5 h-3 w-3 shrink-0 rounded-full"
                      style={{ backgroundColor: topic.color }}
                    />

                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-medium text-[#6F6B7D]">
                        {topic.name}
                      </p>

                      <p className="mt-1 text-[19px] font-semibold leading-tight text-[#4B465C]">
                        {topic.value}%
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-[0_2px_12px_rgba(47,43,61,0.07)] xl:col-span-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 px-6 pb-4 pt-6">
            <CardTitle className="text-[19px] font-semibold text-[#4B465C]">
              Popular Instructors
            </CardTitle>

            <CardActions
              onDownload={() =>
                downloadCsv(
                  "academy-instructors.csv",
                  data.instructors.map((instructor) => ({
                    Instructor: instructor.name,
                    Specialty: instructor.specialty,
                    Courses: instructor.courses,
                  }))
                )
              }
            />
          </CardHeader>

          <CardContent className="px-6 pb-6">
            <div className="mb-3 grid grid-cols-[minmax(0,1fr)_60px] border-y border-[#EBEAF0] py-3.5 text-[11px] font-semibold uppercase tracking-[0.5px] text-[#A5A2AD]">
              <span>Instructors</span>
              <span className="text-right">Courses</span>
            </div>

            <div className="space-y-5 pt-2">
              {data.instructors.map((instructor) => (
                <div
                  key={instructor.id}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Avatar className="h-10 w-10 shrink-0 ring-2 ring-white">
                      <AvatarImage
                        src={instructor.avatar}
                        alt={instructor.name}
                      />
                      <AvatarFallback>
                        {instructor.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")
                          .slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>

                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-semibold text-[#4B465C]">
                        {instructor.name}
                      </p>

                      <p className="mt-1 truncate text-[12px] text-[#A5A2AD]">
                        {instructor.specialty}
                      </p>
                    </div>
                  </div>

                  <span className="w-10 shrink-0 text-right text-[14px] font-semibold text-[#6F6B7D]">
                    {instructor.courses}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Top courses, webinar, assignments */}
      <section className="grid items-stretch gap-6 lg:grid-cols-3">
        <Card className="border-0 shadow-[0_2px_12px_rgba(47,43,61,0.07)]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 px-6 pb-4 pt-6">
            <CardTitle className="text-[19px] font-semibold text-[#4B465C]">
              Top Courses
            </CardTitle>

            <CardActions
              onDownload={() =>
                downloadCsv(
                  "academy-top-courses.csv",
                  data.topCourses.map((course) => ({
                    Course: course.name,
                    Views: course.views,
                  }))
                )
              }
            />
          </CardHeader>

          <CardContent className="space-y-5 px-6 pb-6 pt-1">
            {data.topCourses.map((course) => {
              const Icon = TOP_COURSE_ICONS[course.icon] || BookOpen;

              return (
                <div
                  key={course.id}
                  className="group flex items-center gap-3 rounded-lg transition-colors hover:bg-[#FAF9FC]"
                >
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: course.bg,
                      color: course.color,
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <p className="min-w-0 flex-1 text-[13px] font-medium leading-5 text-[#6F6B7D] transition-colors group-hover:text-[#7367F0]">
                    {course.name}
                  </p>

                  <Badge
                    variant="secondary"
                    className="shrink-0 rounded-md bg-[#F1F0F4] px-2.5 py-1.5 text-[11px] font-semibold text-[#8A8795] hover:bg-[#F1F0F4]"
                  >
                    {course.views} Views
                  </Badge>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Webinar card with the requested illustration */}
        <Card className="overflow-hidden border-0 shadow-[0_2px_12px_rgba(47,43,61,0.07)]">
          <CardContent className="flex h-full flex-col p-5">
            <div className="relative mb-5 flex h-[165px] items-center justify-center overflow-hidden rounded-xl bg-[#EAE7FF]">
              <div className="absolute inset-0 bg-gradient-to-br from-[#EAE7FF] via-[#E6E2FF] to-[#DCD6FF]" />

              <img
                src={data.webinar.bannerImage}
                alt="Woman working on a laptop"
                className="relative z-10 h-full max-w-full object-contain object-bottom"
              />

              <Badge className="absolute left-3 top-3 z-20 border-0 bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-[#7367F0] shadow-sm hover:bg-white/90">
                Live session
              </Badge>
            </div>

            <h2 className="text-[19px] font-semibold text-[#4B465C]">
              {data.webinar.title}
            </h2>

            <p className="mt-2 line-clamp-2 min-h-[44px] text-[13px] leading-6 text-[#8A8795]">
              {data.webinar.description}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EEEAFE] text-[#7367F0]">
                  <CalendarDays className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-[13px] font-semibold text-[#4B465C]">
                    {data.webinar.date}
                  </p>
                  <p className="text-[11px] text-[#A5A2AD]">Date</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EEEAFE] text-[#7367F0]">
                  <Clock3 className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-[13px] font-semibold text-[#4B465C]">
                    {data.webinar.duration}
                  </p>
                  <p className="text-[11px] text-[#A5A2AD]">Duration</p>
                </div>
              </div>
            </div>

            <Button
              type="button"
              onClick={() => setRegistered(true)}
              disabled={registered}
              className="mt-6 h-12 w-full rounded-lg bg-[#7367F0] text-[14px] font-semibold text-white shadow-[0_3px_8px_rgba(115,103,240,0.25)] hover:bg-[#6558E8] disabled:bg-[#28C76F]"
            >
              {registered ? (
                <>
                  <Check className="mr-2 h-4 w-4" />
                  You&apos;re registered
                </>
              ) : (
                "Join the event"
              )}
            </Button>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-[0_2px_12px_rgba(47,43,61,0.07)]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 px-6 pb-4 pt-6">
            <CardTitle className="text-[19px] font-semibold text-[#4B465C]">
              Assignment Progress
            </CardTitle>

            <CardActions
              onDownload={() =>
                downloadCsv(
                  "academy-assignments.csv",
                  data.assignments.map((item) => ({
                    Assignment: item.name,
                    Progress: `${item.progress}%`,
                    Tasks: item.tasks,
                  }))
                )
              }
            />
          </CardHeader>

          <CardContent className="space-y-4 px-6 pb-6 pt-1">
            {data.assignments.map((assignment) => (
              <div
                key={assignment.id}
                className="rounded-lg transition-colors hover:bg-[#FAF9FC]"
              >
                <div className="flex items-center gap-3 py-2">
                  <ProgressRing
                    value={assignment.progress}
                    color={assignment.color}
                    size={52}
                  />

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-semibold text-[#4B465C]">
                      {assignment.name}
                    </p>

                    <p className="mt-1 text-[11px] text-[#A5A2AD]">
                      {assignment.tasks} Tasks
                    </p>
                  </div>

                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={`View ${assignment.name} details`}
                    onClick={() =>
                      setSelectedAssignment(
                        selectedAssignment === assignment.id
                          ? null
                          : assignment.id
                      )
                    }
                    className="h-9 w-9 shrink-0 rounded-md bg-[#F1F0F4] text-[#8A8795] hover:bg-[#EEEAFE] hover:text-[#7367F0]"
                  >
                    <ChevronRight
                      className={`h-4 w-4 transition-transform ${
                        selectedAssignment === assignment.id
                          ? "rotate-90"
                          : ""
                      }`}
                    />
                  </Button>
                </div>

                {selectedAssignment === assignment.id && (
                  <div className="mb-2 ml-[64px] rounded-md bg-[#F7F6FA] px-3 py-2.5 text-[12px] leading-5 text-[#8A8795]">
                    {assignment.detail}
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      {/* Courses table */}
      <Card className="overflow-hidden border-0 shadow-[0_2px_12px_rgba(47,43,61,0.07)]">
        <CardHeader className="flex flex-col gap-4 px-6 pb-5 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-[20px] font-semibold text-[#4B465C]">
              Course you are taking
            </CardTitle>

            <p className="mt-1.5 text-[13px] text-[#A5A2AD]">
              Track your learning progress and course activity.
            </p>
          </div>

          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
            {selectedCourses.length > 0 && (
              <Badge className="w-fit border-0 bg-[#EEEAFE] text-[#7367F0] hover:bg-[#EEEAFE]">
                {selectedCourses.length} selected
              </Badge>
            )}

            <div className="relative w-full sm:w-[260px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A5A2AD]" />

              <Input
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search Course"
                aria-label="Search courses"
                className="h-11 rounded-lg border-[#DBDADE] pl-9 text-[13px] focus-visible:ring-[#7367F0]"
              />
            </div>

            <Button
              type="button"
              variant="outline"
              onClick={downloadCourses}
              className="h-11 border-[#DBDADE] px-4 text-[13px] text-[#6F6B7D] hover:bg-[#F7F6FA]"
            >
              Export
            </Button>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <div className="min-w-[1080px]">
              <div className="grid grid-cols-[52px_minmax(290px,1.4fr)_125px_minmax(230px,1fr)_minmax(270px,1.05fr)] items-center border-y border-[#EBEAF0] bg-[#FCFBFD] px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.55px] text-[#A5A2AD]">
                <div>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Select all visible courses"
                    onClick={toggleVisibleCourses}
                    className={`h-5 w-5 rounded-[4px] border-[#DBDADE] p-0 ${
                      allVisibleSelected
                        ? "border-[#7367F0] bg-[#7367F0] text-white hover:bg-[#6558E8]"
                        : "bg-white text-transparent"
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </Button>
                </div>

                <span>Course Name</span>
                <span>Time</span>
                <span>Progress</span>
                <span className="pl-2">Status</span>
              </div>

              {visibleCourses.length > 0 ? (
                visibleCourses.map((course) => {
                  const CourseIcon = COURSE_ICONS[course.icon] || BookOpen;
                  const selected = selectedCourses.includes(course.id);

                  return (
                    <div
                      key={course.id}
                      className={`grid grid-cols-[52px_minmax(290px,1.4fr)_125px_minmax(230px,1fr)_minmax(270px,1.05fr)] items-center border-b border-[#F0EFF4] px-6 py-4 transition-colors hover:bg-[#FAF9FC] ${
                        selected ? "bg-[#F7F6FF]" : "bg-white"
                      }`}
                    >
                      <div>
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          aria-label={`Select ${course.name}`}
                          onClick={() => toggleCourse(course.id)}
                          className={`h-5 w-5 rounded-[4px] border-[#DBDADE] p-0 ${
                            selected
                              ? "border-[#7367F0] bg-[#7367F0] text-white hover:bg-[#6558E8]"
                              : "bg-white text-transparent"
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" />
                        </Button>
                      </div>

                      <div className="flex min-w-0 items-center gap-3 pr-4">
                        <div
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg"
                          style={{
                            backgroundColor: course.color,
                            color: course.iconColor,
                          }}
                        >
                          <CourseIcon className="h-5 w-5" />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-semibold text-[#4B465C]">
                            {course.name}
                          </p>

                          <div className="mt-1.5 flex min-w-0 items-center gap-1.5">
                            <Avatar className="h-[19px] w-[19px] shrink-0">
                              <AvatarImage
                                src={course.instructorAvatar}
                                alt={course.instructor}
                              />
                              <AvatarFallback className="text-[9px]">
                                {course.instructor.slice(0, 1)}
                              </AvatarFallback>
                            </Avatar>

                            <span className="truncate text-[11px] text-[#8A8795]">
                              {course.instructor}
                            </span>
                          </div>
                        </div>
                      </div>

                      <span className="text-[13px] font-medium text-[#6F6B7D]">
                        {course.duration}
                      </span>

                      <div className="flex items-center gap-3 pr-5">
                        <span className="w-9 shrink-0 text-[12px] font-semibold text-[#6F6B7D]">
                          {course.progress}%
                        </span>

                        <div className="h-[8px] min-w-0 flex-1 overflow-hidden rounded-full bg-[#ECEBF0]">
                          <div
                            className="h-full rounded-full bg-[#7367F0] transition-all duration-500"
                            style={{ width: `${course.progress}%` }}
                          />
                        </div>

                        <span className="w-[56px] shrink-0 text-right text-[11px] text-[#A5A2AD]">
                          {course.completedLessons}/{course.totalLessons}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-3 pl-2">
                        <div className="flex items-center gap-2 text-[#7367F0]">
                          <Users className="h-[17px] w-[17px]" />
                          <span className="text-[12px] font-medium text-[#6F6B7D]">
                            {course.students}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-[#20B8C2]">
                          <BookOpen className="h-[17px] w-[17px]" />
                          <span className="text-[12px] font-medium text-[#6F6B7D]">
                            {course.assignments}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-[#EA5455]">
                          <Video className="h-[17px] w-[17px]" />
                          <span className="text-[12px] font-medium text-[#6F6B7D]">
                            {course.videos}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="px-6 py-14 text-center text-[14px] text-[#A5A2AD]">
                  No courses match your search.
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[12px] text-[#A5A2AD]">
              Showing{" "}
              {filteredCourses.length === 0
                ? 0
                : (currentPage - 1) * pageSize + 1}{" "}
              to {Math.min(currentPage * pageSize, filteredCourses.length)} of{" "}
              {filteredCourses.length} entries
            </p>

            <div className="flex items-center gap-1 self-end sm:self-auto">
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="First page"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(1)}
                className="h-9 w-9 border-[#E5E4E9] text-[#8A8795] disabled:opacity-40"
              >
                <ChevronsLeft className="h-4 w-4" />
              </Button>

              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Previous page"
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage((page) => Math.max(1, page - 1))
                }
                className="h-9 w-9 border-[#E5E4E9] text-[#8A8795] disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>

              {Array.from(
                { length: pageCount },
                (_, index) => index + 1
              )
                .slice(0, 5)
                .map((page) => (
                  <Button
                    key={page}
                    type="button"
                    variant={currentPage === page ? "default" : "outline"}
                    onClick={() => setCurrentPage(page)}
                    className={`h-9 min-w-9 px-2.5 text-[12px] ${
                      currentPage === page
                        ? "bg-[#7367F0] text-white hover:bg-[#6558E8]"
                        : "border-[#E5E4E9] text-[#8A8795] hover:bg-[#F7F6FA]"
                    }`}
                  >
                    {page}
                  </Button>
                ))}

              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Next page"
                disabled={currentPage === pageCount}
                onClick={() =>
                  setCurrentPage((page) => Math.min(pageCount, page + 1))
                }
                className="h-9 w-9 border-[#E5E4E9] text-[#8A8795] disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>

              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Last page"
                disabled={currentPage === pageCount}
                onClick={() => setCurrentPage(pageCount)}
                className="h-9 w-9 border-[#E5E4E9] text-[#8A8795] disabled:opacity-40"
              >
                <ChevronsRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function AcademyDashboardPage() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadDashboard() {
      try {
        const response = await fetch("/api/dashboard/academy", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Could not load Academy dashboard data.");
        }

        const result = await response.json();

        if (!cancelled) {
          setDashboardData(result);
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError.message || "Something went wrong.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <DashboardLayout>
      <div className="mx-auto w-full max-w-[1680px]">
        {loading ? (
          <LoadingDashboard />
        ) : error || !dashboardData ? (
          <Card className="border-0 p-8 shadow-sm">
            <div className="mx-auto max-w-lg text-center">
              <Sparkles className="mx-auto h-10 w-10 text-[#7367F0]" />

              <h1 className="mt-4 text-xl font-semibold text-[#4B465C]">
                Academy dashboard could not load
              </h1>

              <p className="mt-2 text-sm text-[#8A8795]">
                {error || "No dashboard data was returned."}
              </p>

              <Button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-5 bg-[#7367F0] hover:bg-[#6558E8]"
              >
                Try again
              </Button>
            </div>
          </Card>
        ) : (
          <AcademyDashboardContent data={dashboardData} />
        )}
      </div>
    </DashboardLayout>
  );
}