"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Clock3,
  Gift,
  GraduationCap,
  Play,
  RotateCcw,
  Search,
  Star,
  Users,
  X,
} from "lucide-react";

const PAGE_SIZE = 6;

function CourseProgress({ value }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="h-[7px] flex-1 overflow-hidden rounded-full bg-[#ECEBF0]">
        <div
          className="h-full rounded-full bg-[#7367F0] transition-all duration-500"
          style={{ width: `${value}%` }}
        />
      </div>

      <span className="w-[36px] shrink-0 text-right text-[11px] font-semibold text-[#6F6B7D]">
        {value}%
      </span>
    </div>
  );
}

function CourseCard({ course, progress, onContinue, onReset }) {
  const completed = progress >= 100;

  return (
    <Card className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#E7E6EB] bg-white shadow-[0_2px_8px_rgba(47,43,61,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9D5FF] hover:shadow-[0_9px_24px_rgba(47,43,61,0.10)]">
      <div className="relative mx-3 mt-3 overflow-hidden rounded-md bg-[#F4F3F6]">
        <img
          src={course.image}
          alt={course.title}
          loading="lazy"
          className="h-[190px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
        />
      </div>

      <CardContent className="flex flex-1 flex-col px-4 pb-4 pt-3">
        <div className="flex items-center justify-between gap-2">
          <Badge
            className="rounded-sm border-0 px-2 py-1 text-[10px] font-semibold hover:opacity-90"
            style={{
              backgroundColor: course.categoryBg,
              color: course.categoryColor,
            }}
          >
            {course.category}
          </Badge>

          <div className="flex shrink-0 items-center gap-1 text-[12px]">
            <span className="font-semibold text-[#6F6B7D]">
              {course.rating}
            </span>

            <Star className="h-3.5 w-3.5 fill-[#FF9F43] text-[#FF9F43]" />

            <span className="text-[10px] text-[#A5A2AD]">
              ({course.reviews})
            </span>
          </div>
        </div>

        <h3 className="mt-2.5 line-clamp-1 text-[16px] font-semibold text-[#4B465C] transition-colors group-hover:text-[#7367F0]">
          {course.title}
        </h3>

        <p className="mt-1.5 line-clamp-2 min-h-[42px] text-[12px] leading-[1.7] text-[#8A8795]">
          {course.description}
        </p>

        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-[11px] text-[#A5A2AD]">
            <Clock3 className="h-3.5 w-3.5" />
            {completed ? "Completed" : course.duration}
          </span>

          <span className="flex items-center gap-1 text-[11px] text-[#A5A2AD]">
            <Users className="h-3.5 w-3.5" />
            {course.students}
          </span>
        </div>

        <div className="mt-3">
          <CourseProgress value={progress} />
        </div>

        <div
          className={`mt-auto grid gap-2 pt-4 ${
            completed ? "grid-cols-1" : "grid-cols-2"
          }`}
        >
          <Button
            type="button"
            variant="outline"
            onClick={() => onReset(course)}
            className="h-9 min-w-0 rounded-md border-[#E7E6EB] bg-[#F3F2F5] px-2 text-[11px] font-medium text-[#6F6B7D] hover:border-[#D9D5FF] hover:bg-[#EEEAFE] hover:text-[#7367F0]"
          >
            <RotateCcw className="mr-1.5 h-3.5 w-3.5 shrink-0" />
            Start Over
          </Button>

          {!completed && (
            <Button
              type="button"
              onClick={() => onContinue(course, progress)}
              className="h-9 min-w-0 rounded-md bg-[#EEEAFE] px-2 text-[11px] font-semibold text-[#7367F0] shadow-none hover:bg-[#7367F0] hover:text-white"
            >
              Continue
              <ChevronRight className="ml-1 h-3.5 w-3.5 shrink-0" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function PromoCard({ promo, onClick }) {
  const isPurple = promo.variant === "purple";

  return (
    <Card
      className={`relative min-h-[160px] overflow-hidden rounded-lg border-0 shadow-none ${
        isPurple ? "bg-[#F0EDFF]" : "bg-[#FFF0F1]"
      }`}
    >
      <CardContent className="relative flex min-h-[160px] items-center p-5 sm:px-6">
        <div className="relative z-10 w-[68%] pr-2">
          <h3
            className={`text-[17px] font-semibold ${
              isPurple ? "text-[#7367F0]" : "text-[#EA5455]"
            }`}
          >
            {promo.title}
          </h3>

          <p className="mt-1.5 text-[12px] leading-[1.7] text-[#8A8795]">
            {promo.description}
          </p>

          <Button
            type="button"
            onClick={onClick}
            className={`mt-3 h-9 rounded-md px-4 text-[11px] font-semibold text-white ${
              isPurple
                ? "bg-[#7367F0] hover:bg-[#6558E8]"
                : "bg-[#EA5455] hover:bg-[#D94748]"
            }`}
          >
            {promo.buttonLabel}
          </Button>
        </div>

        <img
          src={promo.image}
          alt=""
          loading="lazy"
          className="absolute bottom-0 right-2 h-[145px] w-[35%] object-contain object-bottom sm:right-4 sm:h-[155px]"
        />
      </CardContent>
    </Card>
  );
}

/* Actual video player inside the course card */
function FreeCourseCard({ item, onPreview }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [playError, setPlayError] = useState(false);

  async function handlePlay() {
    if (!item.video) {
      onPreview(item);
      return;
    }

    const video = videoRef.current;

    if (!video) return;

    setPlayError(false);

    try {
      if (video.paused) {
        await video.play();
      } else {
        video.pause();
      }
    } catch (error) {
      setPlayError(true);
      setPlaying(false);
    }
  }

  return (
    <Card className="group overflow-hidden rounded-lg border border-[#E7E6EB] bg-white shadow-[0_2px_8px_rgba(47,43,61,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(47,43,61,0.09)]">
      <div className="relative mx-3 mt-3 overflow-hidden rounded-md bg-[#F4F3F6]">
        {item.video ? (
          <video
            ref={videoRef}
            controls
            playsInline
            preload="metadata"
            poster={item.poster || undefined}
            onPlay={() => {
              setPlaying(true);
              setPlayError(false);
            }}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onError={() => {
              setPlayError(true);
              setPlaying(false);
            }}
            className="h-[165px] w-full bg-black object-cover"
          >
            <source src={item.video} type="video/mp4" />
            Your browser does not support HTML video.
          </video>
        ) : (
          <>
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              className="h-[165px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            <Button
              type="button"
              size="icon"
              aria-label={`Preview ${item.title}`}
              onClick={handlePlay}
              className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#EA5455] text-white shadow-lg hover:scale-110 hover:bg-[#D94748]"
            >
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            </Button>
          </>
        )}

        {playError && (
          <div className="absolute inset-x-2 bottom-2 rounded-md bg-[#2F2B3D]/90 px-3 py-2 text-center text-[11px] text-white">
            Video could not be played.
            {item.video && (
              <a
                href={item.video}
                target="_blank"
                rel="noreferrer"
                className="ml-1 font-semibold text-[#D8D2FF] underline"
              >
                Open video directly
              </a>
            )}
          </div>
        )}

        {item.video && !playing && (
          <Button
            type="button"
            size="icon"
            aria-label={`Play ${item.title}`}
            onClick={handlePlay}
            className="absolute left-1/2 top-[42%] h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#EA5455] text-white shadow-lg hover:scale-110 hover:bg-[#D94748]"
          >
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </Button>
        )}
      </div>

      <CardContent className="px-4 pb-4 pt-3">
        <h3 className="text-[16px] font-semibold text-[#4B465C]">
          {item.title}
        </h3>

        <p className="mt-1.5 line-clamp-2 text-[12px] leading-[1.7] text-[#8A8795]">
          {item.description}
        </p>
      </CardContent>
    </Card>
  );
}

function Modal({ children, onClose, wide = false }) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#201D2B]/60 p-4 backdrop-blur-[3px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        className={`relative max-h-[90vh] w-full overflow-y-auto rounded-xl bg-white p-5 shadow-2xl sm:p-7 ${
          wide ? "max-w-3xl" : "max-w-lg"
        }`}
      >
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 h-9 w-9 rounded-full text-[#8A8795] hover:bg-[#F4F3F8]"
        >
          <X className="h-5 w-5" />
        </Button>

        {children}
      </div>
    </div>
  );
}

function Pagination({ currentPage, pageCount, onPageChange }) {
  return (
    <div className="mt-5 flex items-center justify-center gap-1.5">
      <Button
        type="button"
        variant="outline"
        size="icon"
        aria-label="First page"
        disabled={currentPage === 1}
        onClick={() => onPageChange(1)}
        className="h-8 w-8 border-[#E5E4E9] text-[#8A8795] disabled:opacity-40"
      >
        <ChevronsLeft className="h-4 w-4" />
      </Button>

      <Button
        type="button"
        variant="outline"
        size="icon"
        aria-label="Previous page"
        disabled={currentPage === 1}
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        className="h-8 w-8 border-[#E5E4E9] text-[#8A8795] disabled:opacity-40"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>

      {Array.from({ length: pageCount }, (_, index) => index + 1).map(
        (page) => (
          <Button
            key={page}
            type="button"
            variant={page === currentPage ? "default" : "outline"}
            onClick={() => onPageChange(page)}
            className={`h-8 min-w-8 px-2 text-[11px] ${
              page === currentPage
                ? "bg-[#7367F0] text-white hover:bg-[#6558E8]"
                : "border-[#E5E4E9] text-[#8A8795] hover:bg-[#F7F6FA]"
            }`}
          >
            {page}
          </Button>
        )
      )}

      <Button
        type="button"
        variant="outline"
        size="icon"
        aria-label="Next page"
        disabled={currentPage === pageCount}
        onClick={() =>
          onPageChange(Math.min(pageCount, currentPage + 1))
        }
        className="h-8 w-8 border-[#E5E4E9] text-[#8A8795] disabled:opacity-40"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>

      <Button
        type="button"
        variant="outline"
        size="icon"
        aria-label="Last page"
        disabled={currentPage === pageCount}
        onClick={() => onPageChange(pageCount)}
        className="h-8 w-8 border-[#E5E4E9] text-[#8A8795] disabled:opacity-40"
      >
        <ChevronsRight className="h-4 w-4" />
      </Button>
    </div>
  );
}

export default function AcademyMyCoursesPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Courses");
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [hideCompleted, setHideCompleted] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [progressOverrides, setProgressOverrides] = useState({});

  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedPreview, setSelectedPreview] = useState(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadCourses() {
      try {
        const response = await fetch("/api/dashboard/academy/my-courses", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Could not load Academy courses.");
        }

        const result = await response.json();

        if (!cancelled) {
          setData(result);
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

    loadCourses();

    return () => {
      cancelled = true;
    };
  }, []);

  const categories = useMemo(() => {
    if (!data) return ["All Courses"];

    return [
      "All Courses",
      ...new Set(data.courses.map((course) => course.category)),
    ];
  }, [data]);

  const filteredCourses = useMemo(() => {
    if (!data) return [];

    const normalized = search.trim().toLowerCase();

    return data.courses
      .map((course) => ({
        ...course,
        currentProgress:
          progressOverrides[course.id] ?? course.progress,
      }))
      .filter((course) => {
        const matchesSearch =
          !normalized ||
          [course.title, course.description, course.category].some(
            (value) => value.toLowerCase().includes(normalized)
          );

        const matchesCategory =
          category === "All Courses" || course.category === category;

        const matchesCompletion =
          !hideCompleted || course.currentProgress < 100;

        return matchesSearch && matchesCategory && matchesCompletion;
      });
  }, [data, search, category, hideCompleted, progressOverrides]);

  const pageCount = Math.max(
    1,
    Math.ceil(filteredCourses.length / PAGE_SIZE)
  );

  const visibleCourses = filteredCourses.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  function changeSearch(value) {
    setSearch(value);
    setCurrentPage(1);
  }

  function changeCategory(value) {
    setCategory(value);
    setCategoryOpen(false);
    setCurrentPage(1);
  }

  function handleResetCourse(course) {
    setProgressOverrides((current) => ({
      ...current,
      [course.id]: 0,
    }));

    setNotice(`${course.title} has been restarted.`);
  }

  function handleContinueCourse(course, progress) {
    setSelectedCourse({
      ...course,
      currentProgress: progress,
    });
  }

  function handleCompleteLesson() {
    if (!selectedCourse) return;

    const nextProgress = Math.min(
      100,
      selectedCourse.currentProgress + 10
    );

    setProgressOverrides((current) => ({
      ...current,
      [selectedCourse.id]: nextProgress,
    }));

    setSelectedCourse(null);
    setNotice("Your course progress has been updated.");
  }

  function handlePromoCourses() {
    setCategory("All Courses");
    setSearch("");
    setHideCompleted(false);
    setCurrentPage(1);

    document
      .getElementById("my-courses-list")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  }

  function showNotice(message) {
    setNotice(message);
  }

  if (loading) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <div className="h-[190px] animate-pulse rounded-xl bg-[#F0EFF5]" />

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-[440px] animate-pulse rounded-xl bg-[#F0EFF5]"
              />
            ))}
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error || !data) {
    return (
      <DashboardLayout>
        <Card className="border-0 p-8 shadow-sm">
          <div className="mx-auto max-w-lg text-center">
            <GraduationCap className="mx-auto h-12 w-12 text-[#7367F0]" />

            <h1 className="mt-4 text-xl font-semibold text-[#4B465C]">
              My Courses could not load
            </h1>

            <p className="mt-2 text-sm text-[#8A8795]">
              {error || "No course data was returned."}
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
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="mx-auto w-full max-w-[1680px] space-y-6 pb-8">
        {/* Hero banner */}
        <section className="relative flex min-h-[190px] items-center justify-center overflow-hidden rounded-lg border border-[#E9E7F1] bg-white px-5 py-7 shadow-[0_2px_12px_rgba(47,43,61,0.06)] sm:min-h-[205px] sm:px-10">
          <img
            src={data.hero.leftImage}
            alt=""
            className="pointer-events-none absolute left-3 top-1/2 hidden h-[125px] w-[125px] -translate-y-1/2 object-contain sm:block lg:left-7"
          />

          <div className="pointer-events-none absolute -left-10 -top-16 h-40 w-40 rounded-full bg-[#F4F0FF]" />
          <div className="pointer-events-none absolute -bottom-20 -right-10 h-48 w-48 rounded-full bg-[#FFF5EE]" />

          <div className="relative z-10 mx-auto w-full max-w-[700px] text-center">
            <h1 className="text-[22px] font-semibold leading-tight tracking-[-0.4px] text-[#4B465C] sm:text-[26px]">
              {data.hero.title}
            </h1>

            <p className="mt-1 text-[21px] font-semibold text-[#7367F0] sm:text-[24px]">
              {data.hero.highlight}
            </p>

            <p className="mx-auto mt-2 max-w-[620px] text-[12px] leading-[1.8] text-[#8A8795] sm:text-[13px]">
              {data.hero.description}
            </p>

            <form
              className="mx-auto mt-4 flex max-w-[360px] items-center gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                setCurrentPage(1);

                document
                  .getElementById("my-courses-list")
                  ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
              }}
            >
              <Input
                value={search}
                onChange={(event) => changeSearch(event.target.value)}
                placeholder="Find your course..."
                aria-label="Find your course"
                className="h-10 flex-1 rounded-md border-[#DBDADE] bg-white text-[12px] shadow-sm focus-visible:ring-[#7367F0]"
              />

              <Button
                type="submit"
                size="icon"
                aria-label="Search courses"
                className="h-10 w-10 shrink-0 rounded-md bg-[#7367F0] text-white hover:bg-[#6558E8]"
              >
                <Search className="h-4 w-4" />
              </Button>
            </form>
          </div>

          <img
            src={data.hero.rightImage}
            alt=""
            className="pointer-events-none absolute -bottom-2 right-1 hidden h-[145px] w-[145px] object-contain sm:block lg:right-5"
          />
        </section>

        {/* My Courses */}
        <section id="my-courses-list" className="scroll-mt-6">
          <div className="mb-4 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h2 className="text-[21px] font-semibold text-[#4B465C]">
                My Courses
              </h2>

              <p className="mt-1 text-[12px] text-[#A5A2AD]">
                Total {filteredCourses.length} course you have purchased
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Button
                  type="button"
                  variant="outline"
                  aria-expanded={categoryOpen}
                  onClick={() => setCategoryOpen((value) => !value)}
                  className="h-10 min-w-[180px] justify-between border-[#DBDADE] bg-white px-3 text-[12px] font-medium text-[#6F6B7D] hover:bg-[#F7F6FA]"
                >
                  {category}

                  <ChevronDown
                    className={`ml-3 h-4 w-4 transition-transform ${
                      categoryOpen ? "rotate-180" : ""
                    }`}
                  />
                </Button>

                {categoryOpen && (
                  <div className="absolute right-0 top-full z-30 mt-2 max-h-[260px] w-full overflow-y-auto rounded-lg border border-[#E7E6EB] bg-white p-1.5 shadow-[0_8px_24px_rgba(47,43,61,0.14)]">
                    {categories.map((item) => (
                      <Button
                        key={item}
                        type="button"
                        variant="ghost"
                        onClick={() => changeCategory(item)}
                        className={`h-9 w-full justify-start rounded-md px-3 text-[12px] ${
                          category === item
                            ? "bg-[#EEEAFE] font-semibold text-[#7367F0] hover:bg-[#EEEAFE]"
                            : "text-[#6F6B7D] hover:bg-[#F7F6FA]"
                        }`}
                      >
                        {item}
                      </Button>
                    ))}
                  </div>
                )}
              </div>

              <Button
                type="button"
                variant="ghost"
                aria-pressed={hideCompleted}
                onClick={() => {
                  setHideCompleted((value) => !value);
                  setCurrentPage(1);
                }}
                className="h-10 gap-2 px-1 text-[12px] text-[#6F6B7D] hover:bg-transparent"
              >
                <span
                  className={`relative inline-flex h-[20px] w-[36px] shrink-0 items-center rounded-full transition-colors ${
                    hideCompleted ? "bg-[#7367F0]" : "bg-[#D8D6DE]"
                  }`}
                >
                  <span
                    className={`absolute h-[14px] w-[14px] rounded-full bg-white shadow-sm transition-transform ${
                      hideCompleted
                        ? "translate-x-[19px]"
                        : "translate-x-[3px]"
                    }`}
                  />
                </span>

                Hide completed
              </Button>
            </div>
          </div>

          {visibleCourses.length > 0 ? (
            <div className="grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
              {visibleCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  progress={course.currentProgress}
                  onContinue={handleContinueCourse}
                  onReset={handleResetCourse}
                />
              ))}
            </div>
          ) : (
            <Card className="border border-[#E7E6EB] bg-white py-14 text-center shadow-sm">
              <BookOpen className="mx-auto h-10 w-10 text-[#A5A2AD]" />

              <p className="mt-3 text-[15px] font-semibold text-[#4B465C]">
                No courses found
              </p>

              <p className="mt-1 text-[12px] text-[#A5A2AD]">
                Try changing your search or filters.
              </p>

              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setSearch("");
                  setCategory("All Courses");
                  setHideCompleted(false);
                  setCurrentPage(1);
                }}
                className="mt-4 border-[#DBDADE] text-[#7367F0]"
              >
                Clear filters
              </Button>
            </Card>
          )}

          <div className="flex flex-col items-center justify-between gap-3 pt-1 sm:flex-row">
            <p className="text-[11px] text-[#A5A2AD]">
              Showing{" "}
              {filteredCourses.length > 0
                ? (currentPage - 1) * PAGE_SIZE + 1
                : 0}{" "}
              to {Math.min(currentPage * PAGE_SIZE, filteredCourses.length)} of{" "}
              {filteredCourses.length} courses
            </p>

            <Pagination
              currentPage={currentPage}
              pageCount={pageCount}
              onPageChange={setCurrentPage}
            />
          </div>
        </section>

        {/* Promo banners */}
        <section className="grid gap-5 lg:grid-cols-2">
          <PromoCard
            promo={data.promos[0]}
            onClick={() =>
              showNotice("Certificate programs are ready to explore.")
            }
          />

          <PromoCard
            promo={data.promos[1]}
            onClick={handlePromoCourses}
          />
        </section>

        {/* Today's Free Courses */}
        <section className="rounded-lg border border-[#E7E6EB] bg-white p-4 shadow-[0_2px_12px_rgba(47,43,61,0.06)] sm:p-5">
          <div className="grid items-stretch gap-5 xl:grid-cols-[0.9fr_1.1fr_1.1fr]">
            <div className="flex flex-col items-center justify-center px-4 py-4 text-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#EEEAFE] text-[#7367F0]">
                <Gift className="h-6 w-6" />
              </div>

              <h2 className="mt-3 text-[19px] font-semibold text-[#4B465C]">
                {data.freeSection.title}
              </h2>

              <p className="mt-2 max-w-[330px] text-[12px] leading-[1.8] text-[#8A8795]">
                {data.freeSection.description}
              </p>

              <Button
                type="button"
                onClick={handlePromoCourses}
                className="mt-4 h-9 rounded-md bg-[#7367F0] px-5 text-[11px] font-semibold text-white hover:bg-[#6558E8]"
              >
                {data.freeSection.buttonLabel}
              </Button>
            </div>

            {data.freeCourses.map((item) => (
              <FreeCourseCard
                key={item.id}
                item={item}
                onPreview={setSelectedPreview}
              />
            ))}
          </div>
        </section>
      </div>

      {/* Course details modal */}
      {selectedCourse && (
        <Modal onClose={() => setSelectedCourse(null)}>
          <div className="pt-4">
            <img
              src={selectedCourse.image}
              alt={selectedCourse.title}
              className="h-[190px] w-full rounded-lg object-cover"
            />

            <Badge
              className="mt-4 rounded-sm border-0 px-3 py-1.5 text-[11px]"
              style={{
                backgroundColor: selectedCourse.categoryBg,
                color: selectedCourse.categoryColor,
              }}
            >
              {selectedCourse.category}
            </Badge>

            <h2 className="mt-3 text-[22px] font-semibold text-[#4B465C]">
              {selectedCourse.title}
            </h2>

            <p className="mt-2 text-[13px] leading-6 text-[#8A8795]">
              {selectedCourse.description}
            </p>

            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between text-[12px]">
                <span className="text-[#8A8795]">Course progress</span>

                <span className="font-semibold text-[#7367F0]">
                  {selectedCourse.currentProgress}%
                </span>
              </div>

              <CourseProgress value={selectedCourse.currentProgress} />
            </div>

            <Button
              type="button"
              onClick={handleCompleteLesson}
              className="mt-6 h-11 w-full bg-[#7367F0] text-[13px] font-semibold text-white hover:bg-[#6558E8]"
            >
              Complete next lesson
              <Check className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </Modal>
      )}

      {/* Image preview modal for courses without a video URL */}
      {selectedPreview && (
        <Modal onClose={() => setSelectedPreview(null)} wide>
          <div className="pt-4">
            <h2 className="mb-4 pr-8 text-[20px] font-semibold text-[#4B465C]">
              {selectedPreview.title}
            </h2>

            {selectedPreview.video ? (
              <video
                key={selectedPreview.id}
                controls
                playsInline
                preload="metadata"
                poster={selectedPreview.poster || undefined}
                className="w-full rounded-lg bg-black"
              >
                <source
                  src={selectedPreview.video}
                  type="video/mp4"
                />
                Your browser does not support HTML video.
              </video>
            ) : (
              <>
                <img
                  src={selectedPreview.image}
                  alt={selectedPreview.title}
                  className="max-h-[440px] w-full rounded-lg object-contain"
                />

                <p className="mt-3 text-center text-[12px] text-[#8A8795]">
                  A video file has not been provided for this course yet.
                </p>
              </>
            )}

            <p className="mt-4 text-[13px] leading-6 text-[#8A8795]">
              {selectedPreview.description}
            </p>
          </div>
        </Modal>
      )}

      {/* Feedback */}
      {notice && (
        <div className="fixed bottom-6 right-6 z-[110] flex max-w-[calc(100vw-32px)] items-center gap-3 rounded-lg bg-[#2F2B3D] px-4 py-3 text-[12px] text-white shadow-xl">
          <Check className="h-4 w-4 shrink-0 text-[#28C76F]" />

          <span>{notice}</span>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Dismiss message"
            onClick={() => setNotice("")}
            className="h-7 w-7 shrink-0 text-white/70 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      )}
    </DashboardLayout>
  );
}