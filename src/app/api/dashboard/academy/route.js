import { NextResponse } from "next/server";

const baseCourses = [
  {
    name: "Basics of Angular",
    instructor: "Laura Cato",
    instructorAvatar: "https://i.pravatar.cc/80?img=47",
    duration: "17h 34m",
    progress: 76,
    completedLessons: 19,
    totalLessons: 25,
    students: 18,
    assignments: 20,
    videos: 83,
    icon: "shield",
    color: "#FCE4E7",
    iconColor: "#E85D75",
  },
  {
    name: "UI/UX Design",
    instructor: "Maybelle Zmitrovich",
    instructorAvatar: "https://i.pravatar.cc/80?img=44",
    duration: "19h 17m",
    progress: 92,
    completedLessons: 46,
    totalLessons: 50,
    students: 14,
    assignments: 48,
    videos: 43,
    icon: "palette",
    color: "#FFF0DD",
    iconColor: "#E6A23C",
  },
  {
    name: "React Native",
    instructor: "Garrett Langwade",
    instructorAvatar: "https://i.pravatar.cc/80?img=12",
    duration: "16h 16m",
    progress: 87,
    completedLessons: 87,
    totalLessons: 100,
    students: 19,
    assignments: 81,
    videos: 88,
    icon: "atom",
    color: "#DDF7F5",
    iconColor: "#27B6B0",
  },
  {
    name: "Art & Drawing",
    instructor: "Emalia Chace",
    instructorAvatar: "https://i.pravatar.cc/80?img=32",
    duration: "15h 49m",
    progress: 66,
    completedLessons: 33,
    totalLessons: 50,
    students: 28,
    assignments: 21,
    videos: 87,
    icon: "pen",
    color: "#E1F7EE",
    iconColor: "#28B981",
  },
  {
    name: "Basic Fundamentals",
    instructor: "Euel Downes",
    instructorAvatar: "https://i.pravatar.cc/80?img=68",
    duration: "12h 42m",
    progress: 100,
    completedLessons: 100,
    totalLessons: 100,
    students: 13,
    assignments: 19,
    videos: 13,
    icon: "star",
    color: "#EEE9FF",
    iconColor: "#7367F0",
  },
];

const courseSuffixes = [
  "Advanced",
  "Workshop",
  "Masterclass",
  "Practice",
];

const courses = Array.from({ length: 25 }, (_, index) => {
  const base = baseCourses[index % baseCourses.length];
  const group = Math.floor(index / baseCourses.length);

  const progress = Math.max(
    18,
    Math.min(100, base.progress - group * 7)
  );

  const totalLessons = base.totalLessons + group * 5;

  return {
    ...base,
    id: index + 1,
    name:
      group === 0
        ? base.name
        : `${base.name} ${courseSuffixes[group - 1]}`,
    progress,
    totalLessons,
    completedLessons: Math.round(
      (progress / 100) * totalLessons
    ),
    duration:
      group === 0
        ? base.duration
        : `${12 + group * 2}h ${18 + index}m`,
    students: base.students + group * 3,
    assignments: base.assignments + group * 4,
    videos: base.videos + group * 2,
  };
});

const dashboardData = {
  overview: {
    hoursSpent: "34h",
    testResults: "82%",
    coursesCompleted: 14,
    totalTime: "231h 14m",
    timeChange: "+18.4%",
    timeHours: "231h",
  },

  topics: [
    {
      id: "ui",
      name: "UI Design",
      value: 35,
      rank: 6,
      color: "#7367F0",
      projects: 18,
    },
    {
      id: "ux",
      name: "UX Design",
      value: 20,
      rank: 5,
      color: "#20B8C2",
      projects: 12,
    },
    {
      id: "music",
      name: "Music",
      value: 14,
      rank: 4,
      color: "#28C76F",
      projects: 9,
    },
    {
      id: "animation",
      name: "Animation",
      value: 12,
      rank: 3,
      color: "#8A8D93",
      projects: 7,
    },
    {
      id: "react",
      name: "React",
      value: 10,
      rank: 2,
      color: "#EA5455",
      projects: 6,
    },
    {
      id: "seo",
      name: "SEO",
      value: 9,
      rank: 1,
      color: "#FF9F43",
      projects: 5,
    },
  ],

  instructors: [
    {
      id: 1,
      name: "Jordan Stevenson",
      specialty: "Business Intelligence",
      courses: 33,
      avatar: "https://i.pravatar.cc/80?img=11",
    },
    {
      id: 2,
      name: "Bertine Emblin",
      specialty: "Digital Marketing",
      courses: 52,
      avatar: "https://i.pravatar.cc/80?img=49",
    },
    {
      id: 3,
      name: "Bernadette Roositer",
      specialty: "UI/UX Design",
      courses: 12,
      avatar: "https://i.pravatar.cc/80?img=45",
    },
    {
      id: 4,
      name: "Berverie Krabbe",
      specialty: "Vue",
      courses: 8,
      avatar: "https://i.pravatar.cc/80?img=5",
    },
  ],

  topCourses: [
    {
      id: 1,
      name: "Videography: Basic Design Course",
      views: "1.2k",
      icon: "video",
      color: "#7367F0",
      bg: "#EEEAFE",
    },
    {
      id: 2,
      name: "Basic Front-end Development Course",
      views: "834",
      icon: "code",
      color: "#20B8C2",
      bg: "#E2F8F8",
    },
    {
      id: 3,
      name: "Basic Fundamentals of Photography",
      views: "1.7k",
      icon: "camera",
      color: "#28C76F",
      bg: "#E4F8EF",
    },
    {
      id: 4,
      name: "Advanced Dribbble Basics Visual Design",
      views: "2.5k",
      icon: "palette",
      color: "#FF9F43",
      bg: "#FFF1E2",
    },
    {
      id: 5,
      name: "Your First Singing Lesson",
      views: "948",
      icon: "music",
      color: "#EA5455",
      bg: "#FFE8EA",
    },
  ],

  webinar: {
    title: "Upcoming Webinar",
    description:
      "Next Generation Frontend Architecture Using Layout Engine And React Native Web.",
    date: "17 Nov 23",
    duration: "32 Minutes",
    bannerImage:
      "https://demos.pixinvent.com/vuexy-nextjs-admin-template/demo-1/images/illustrations/characters/4.png",
  },

  assignments: [
    {
      id: 1,
      name: "User Experience Design",
      progress: 72,
      tasks: 120,
      color: "#7367F0",
      detail: "86 of 120 tasks have been completed.",
    },
    {
      id: 2,
      name: "Basic Fundamentals",
      progress: 48,
      tasks: 32,
      color: "#28C76F",
      detail: "15 of 32 tasks have been completed.",
    },
    {
      id: 3,
      name: "React Native components",
      progress: 15,
      tasks: 312,
      color: "#EA5455",
      detail: "47 of 312 tasks have been completed.",
    },
    {
      id: 4,
      name: "Basic of music theory",
      progress: 24,
      tasks: 55,
      color: "#20B8C2",
      detail: "13 of 55 tasks have been completed.",
    },
  ],

  courses,
};

export async function GET() {
  return NextResponse.json(dashboardData, {
    headers: {
      "Cache-Control": "no-store, max-age=0",
    },
  });
}