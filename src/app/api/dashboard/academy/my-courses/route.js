import { NextResponse } from "next/server";

const imageBase =
  "https://demos.pixinvent.com/vuexy-nextjs-admin-template/demo-1/images";

const VIDEO_URL =
  "https://cdn.plyr.io/static/demo/View_From_A_Blue_Moon_Trailer-576p.mp4";

const courses = [
  {
    id: 1,
    title: "Basics of Angular",
    category: "Web",
    categoryColor: "#7367F0",
    categoryBg: "#EEEAFE",
    rating: "4.4",
    reviews: "1.23k",
    description:
      "Introductory course for Angular and framework basics in web development.",
    duration: "30 minutes",
    students: 1250,
    progress: 76,
    image: `${imageBase}/apps/academy/1.png`,
  },
  {
    id: 2,
    title: "Figma & More",
    category: "UI/UX",
    categoryColor: "#20B8C2",
    categoryBg: "#E2F8F8",
    rating: "4.2",
    reviews: "424",
    description:
      "Introductory course for design and framework basics in web development.",
    duration: "16 hours",
    students: 840,
    progress: 92,
    image: `${imageBase}/apps/academy/2.png`,
  },
  {
    id: 3,
    title: "Keyword Research",
    category: "SEO",
    categoryColor: "#FF9F43",
    categoryBg: "#FFF1E2",
    rating: "5",
    reviews: "12",
    description:
      "Keyword suggestion tool provides comprehensive details and suggestions.",
    duration: "7 hours",
    students: 320,
    progress: 84,
    image: `${imageBase}/apps/academy/3.png`,
  },
  {
    id: 4,
    title: "Basics to Advanced",
    category: "Music",
    categoryColor: "#EA5455",
    categoryBg: "#FFE8EA",
    rating: "3.8",
    reviews: "634",
    description:
      "20 more lessons like this about music production, writing, mixing, mastering.",
    duration: "30 minutes",
    students: 920,
    progress: 63,
    image: `${imageBase}/apps/academy/4.png`,
  },
  {
    id: 5,
    title: "Art & Drawing",
    category: "Painting",
    categoryColor: "#28C76F",
    categoryBg: "#E4F8EF",
    rating: "4.7",
    reviews: "34",
    description:
      "Easy-to-follow video and guides show you how to draw animals, people and more.",
    duration: "Completed",
    students: 610,
    progress: 100,
    image: `${imageBase}/apps/academy/6.png`,
  },
  {
    id: 6,
    title: "Basics Fundamentals",
    category: "UI/UX",
    categoryColor: "#7367F0",
    categoryBg: "#EEEAFE",
    rating: "3.6",
    reviews: "2.5k",
    description:
      "This guide will help you develop a systematic and programmatic approach to user interface design.",
    duration: "16 hours",
    students: 2480,
    progress: 68,
    image: `${imageBase}/apps/academy/1.png`,
  },
];

const data = {
  hero: {
    title: "Education, talents, and career opportunities.",
    highlight: "All in one place.",
    description:
      "Grow your skill with the most reliable online courses and certifications in marketing, information technology, programming, and data science.",

    leftImage:
      "https://oss.starxw.com/test/assets/img/illustrations/bulb-light.png",

    rightImage:
      "https://oss.starxw.com/test/assets/img/illustrations/pencil-rocket.png",
  },

  courses,

  promos: [
    {
      id: 1,
      title: "Earn a Certificate",
      description:
        "Get the right professional certificate program for you.",
      buttonLabel: "View Programs",
      image: `${imageBase}/illustrations/characters/8.png`,
      variant: "purple",
    },
    {
      id: 2,
      title: "Best Rated Courses",
      description:
        "Enroll now in the most popular and best rated courses.",
      buttonLabel: "View Courses",
      image: `${imageBase}/illustrations/characters/9.png`,
      variant: "pink",
    },
  ],

  freeSection: {
    title: "Today's Free Courses",
    description:
      "We offer 284 Free Online courses from top tutors and companies to help you start or advance your career skills. Learn online for free and fast today!",
    buttonLabel: "Get Premium Courses",
  },

  freeCourses: [
    {
      id: 1,
      title: "Your First Singing Lesson",
      description:
        "In the same way as any other artistic domain, singing lends itself perfectly to self-teaching.",
      poster: `${imageBase}/apps/academy/4.png`,
      video: VIDEO_URL,
      image: null,
    },
    {
      id: 2,
      title: "Guitar for Beginners",
      description:
        "The Fender Acoustic Guitar is the best choice for both beginners and professionals offering a great sound.",
      image: `${imageBase}/apps/academy/8.png`,
      poster: `${imageBase}/apps/academy/8.png`,
      video: VIDEO_URL,
    },
  ],
};

export async function GET() {
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "no-store, max-age=0",
    },
  });
}