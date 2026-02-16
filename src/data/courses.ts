export interface Lesson {
  id: string;
  title: string;
  duration: string;
  description: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  instructor: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  lessonsCount: number;
  rating: number;
  studentsEnrolled: number;
  price: number;
  image: string;
  lessons: Lesson[];
}

export const courses: Course[] = [
  {
    id: "web-development-fundamentals",
    title: "Web Development Fundamentals",
    description:
      "Learn HTML, CSS, and JavaScript from scratch. Build responsive websites and understand the core technologies of the web.",
    longDescription:
      "This comprehensive course covers everything you need to know to start building modern websites. From semantic HTML and CSS layouts to interactive JavaScript, you will gain hands-on experience with real-world projects. By the end, you will be able to create responsive, accessible websites from scratch.",
    instructor: "Sarah Johnson",
    category: "Development",
    level: "Beginner",
    duration: "8 weeks",
    lessonsCount: 24,
    rating: 4.8,
    studentsEnrolled: 3420,
    price: 49,
    image: "/images/web-dev.svg",
    lessons: [
      { id: "1", title: "Introduction to HTML", duration: "45 min", description: "Learn the building blocks of web pages." },
      { id: "2", title: "HTML Forms & Tables", duration: "50 min", description: "Build interactive forms and structured data tables." },
      { id: "3", title: "CSS Fundamentals", duration: "55 min", description: "Style your web pages with colors, fonts, and layouts." },
      { id: "4", title: "Responsive Design", duration: "60 min", description: "Make your websites look great on any device." },
      { id: "5", title: "JavaScript Basics", duration: "50 min", description: "Add interactivity to your web pages." },
      { id: "6", title: "DOM Manipulation", duration: "55 min", description: "Dynamically update page content with JavaScript." },
    ],
  },
  {
    id: "data-science-python",
    title: "Data Science with Python",
    description:
      "Master data analysis, visualization, and machine learning using Python, Pandas, and Scikit-learn.",
    longDescription:
      "Dive into the world of data science with Python. This course takes you from data manipulation with Pandas to building predictive models with Scikit-learn. You will work with real datasets, create compelling visualizations, and learn to extract meaningful insights from data.",
    instructor: "Michael Chen",
    category: "Data Science",
    level: "Intermediate",
    duration: "10 weeks",
    lessonsCount: 30,
    rating: 4.9,
    studentsEnrolled: 2150,
    price: 79,
    image: "/images/data-science.svg",
    lessons: [
      { id: "1", title: "Python for Data Science", duration: "60 min", description: "Set up your environment and review Python essentials." },
      { id: "2", title: "NumPy Fundamentals", duration: "55 min", description: "Work with numerical arrays and mathematical operations." },
      { id: "3", title: "Pandas DataFrames", duration: "65 min", description: "Load, clean, and transform datasets." },
      { id: "4", title: "Data Visualization", duration: "50 min", description: "Create charts and graphs with Matplotlib and Seaborn." },
      { id: "5", title: "Statistical Analysis", duration: "60 min", description: "Apply statistics to understand your data." },
      { id: "6", title: "Intro to Machine Learning", duration: "70 min", description: "Build your first predictive model." },
    ],
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design Masterclass",
    description:
      "Design beautiful, user-friendly interfaces. Learn design thinking, wireframing, prototyping, and usability testing.",
    longDescription:
      "Transform your design skills with this complete UI/UX course. Learn the principles of user-centered design, create wireframes and prototypes, and conduct usability tests. You will use industry-standard tools and techniques to design interfaces that users love.",
    instructor: "Emily Rodriguez",
    category: "Design",
    level: "Beginner",
    duration: "6 weeks",
    lessonsCount: 18,
    rating: 4.7,
    studentsEnrolled: 1890,
    price: 59,
    image: "/images/ui-ux.svg",
    lessons: [
      { id: "1", title: "Design Thinking Process", duration: "40 min", description: "Understand the user-centered design methodology." },
      { id: "2", title: "User Research Methods", duration: "50 min", description: "Learn how to gather insights from real users." },
      { id: "3", title: "Wireframing", duration: "55 min", description: "Sketch and structure your interface layouts." },
      { id: "4", title: "Visual Design Principles", duration: "45 min", description: "Master color, typography, and spacing." },
      { id: "5", title: "Prototyping", duration: "60 min", description: "Build interactive prototypes for user testing." },
      { id: "6", title: "Usability Testing", duration: "50 min", description: "Validate your designs with real users." },
    ],
  },
  {
    id: "react-advanced",
    title: "Advanced React Patterns",
    description:
      "Take your React skills to the next level with advanced patterns, performance optimization, and state management.",
    longDescription:
      "Go beyond the basics of React and master advanced patterns used in production applications. Learn about render optimization, custom hooks, compound components, and state management strategies. This course is designed for developers who want to write cleaner, more performant React code.",
    instructor: "David Park",
    category: "Development",
    level: "Advanced",
    duration: "8 weeks",
    lessonsCount: 24,
    rating: 4.9,
    studentsEnrolled: 1240,
    price: 89,
    image: "/images/react.svg",
    lessons: [
      { id: "1", title: "React Performance Deep Dive", duration: "65 min", description: "Profile and optimize your React applications." },
      { id: "2", title: "Custom Hooks Patterns", duration: "55 min", description: "Build reusable logic with custom hooks." },
      { id: "3", title: "Compound Components", duration: "60 min", description: "Create flexible, composable component APIs." },
      { id: "4", title: "State Management Strategies", duration: "70 min", description: "Choose the right state management for your app." },
      { id: "5", title: "Server Components", duration: "60 min", description: "Leverage React Server Components for performance." },
      { id: "6", title: "Testing Advanced Patterns", duration: "55 min", description: "Write reliable tests for complex components." },
    ],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing Essentials",
    description:
      "Learn SEO, social media marketing, email campaigns, and analytics to grow any business online.",
    longDescription:
      "Master the fundamentals of digital marketing in this practical course. From SEO and content marketing to paid advertising and analytics, you will learn the strategies and tools used by marketing professionals. Apply your knowledge with hands-on projects using real marketing scenarios.",
    instructor: "Lisa Thompson",
    category: "Marketing",
    level: "Beginner",
    duration: "6 weeks",
    lessonsCount: 18,
    rating: 4.6,
    studentsEnrolled: 2780,
    price: 39,
    image: "/images/marketing.svg",
    lessons: [
      { id: "1", title: "Digital Marketing Landscape", duration: "40 min", description: "Overview of channels and strategies." },
      { id: "2", title: "SEO Fundamentals", duration: "55 min", description: "Optimize your content for search engines." },
      { id: "3", title: "Social Media Strategy", duration: "50 min", description: "Build a presence on social platforms." },
      { id: "4", title: "Email Marketing", duration: "45 min", description: "Create effective email campaigns." },
      { id: "5", title: "Content Marketing", duration: "50 min", description: "Attract audiences with valuable content." },
      { id: "6", title: "Analytics & Measurement", duration: "55 min", description: "Track and optimize your marketing efforts." },
    ],
  },
  {
    id: "mobile-app-development",
    title: "Mobile App Development with React Native",
    description:
      "Build cross-platform mobile apps for iOS and Android using React Native and TypeScript.",
    longDescription:
      "Learn to build professional mobile applications that work on both iOS and Android from a single codebase. This course covers React Native fundamentals, navigation, state management, native APIs, and app store deployment. Graduate with a portfolio-ready mobile app.",
    instructor: "Alex Rivera",
    category: "Development",
    level: "Intermediate",
    duration: "10 weeks",
    lessonsCount: 30,
    rating: 4.8,
    studentsEnrolled: 1650,
    price: 69,
    image: "/images/mobile.svg",
    lessons: [
      { id: "1", title: "React Native Setup", duration: "45 min", description: "Set up your development environment." },
      { id: "2", title: "Core Components", duration: "55 min", description: "Learn the fundamental building blocks." },
      { id: "3", title: "Navigation", duration: "60 min", description: "Implement screen navigation patterns." },
      { id: "4", title: "State Management", duration: "55 min", description: "Manage app state effectively." },
      { id: "5", title: "Native APIs", duration: "65 min", description: "Access camera, location, and more." },
      { id: "6", title: "App Store Deployment", duration: "50 min", description: "Publish your app to the stores." },
    ],
  },
];

export function getCourseById(id: string): Course | undefined {
  return courses.find((course) => course.id === id);
}

export function getFeaturedCourses(): Course[] {
  return courses.filter((course) => course.rating >= 4.8);
}

export const categories = [...new Set(courses.map((c) => c.category))];
