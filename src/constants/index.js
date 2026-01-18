import {
  contact,
  css,
  express,
  git,
  github,
  html,
  javascript,
  linkedin,
  mongodb,
  nodejs,
  react,
  redux,
  tailwindcss,
} from "../assets/icons";

/* =========================
   SKILLS
========================= */
export const skills = [
  {
    imageUrl: html,
    name: "HTML5",
    type: "Frontend",
  },
  {
    imageUrl: css,
    name: "CSS3",
    type: "Frontend",
  },
  {
    imageUrl: javascript,
    name: "JavaScript (ES6+)",
    type: "Frontend",
  },
  {
    imageUrl: react,
    name: "React.js",
    type: "Frontend",
  },
  {
    imageUrl: redux,
    name: "Redux",
    type: "State Management",
  },
  {
    imageUrl: tailwindcss,
    name: "Tailwind CSS",
    type: "Frontend",
  },
  {
    imageUrl: nodejs,
    name: "Node.js",
    type: "Backend",
  },
  {
    imageUrl: express,
    name: "Express.js",
    type: "Backend",
  },
  {
    imageUrl: mongodb,
    name: "MongoDB",
    type: "Database",
  },
  {
    imageUrl: git,
    name: "Git",
    type: "Version Control",
  },
  {
    imageUrl: github,
    name: "GitHub",
    type: "Version Control",
  },
];

/* =========================
   EXPERIENCE & EDUCATION
========================= */
export const experiences = [
  {
    title: "MERN Stack Software Engineer Intern",
    company_name: "Infotechmon Pvt Ltd",
    iconBg: "#accbe1",
    date: "June 2023 - Aug 2023",
    points: [
      "Designed and developed scalable web applications using the MERN stack with a focus on performance and maintainability.",
      "Built reusable React components and optimized rendering, improving page load performance by 40%.",
      "Integrated RESTful APIs using Node.js and Express.js and managed data with MongoDB.",
      "Collaborated with designers and backend engineers to deliver production-ready features in an agile environment.",
    ],
  },
  {
    title: "Bachelor of Technology (B.Tech) – Computer Science Engineering",
    company_name: "Chandigarh Group Of Colleges, Jhanjeri",
    iconBg: "#a2d2ff",
    date: "2021 - 2025",
    points: [
      "Strong foundation in Data Structures, Algorithms, DBMS, Operating Systems, and Web Technologies.",
      "Developed multiple full-stack and frontend projects following scalable architecture and clean coding practices.",
      "Solved 100+ Data Structures and Algorithms problems to strengthen problem-solving and analytical skills.",
      "Actively participated in hackathons, technical events, and coding competitions.",
    ],
  },
  {
    title: "Higher Secondary Education (12th Grade)",
    company_name: "Army Public School, Chandimandir",
    iconBg: "#ffc3a0",
    date: "2020 - 2021",
    points: [
      "Studied Physics, Chemistry, Mathematics, and Computer Science.",
      "Built a strong foundation in programming concepts, logic building, and analytical thinking.",
    ],
  },
];

/* =========================
   SOCIAL LINKS
========================= */
export const socialLinks = [
  {
    name: "Contact",
    iconUrl: contact,
    link: "/contact",
  },
  {
    name: "GitHub",
    iconUrl: github,
    link: "https://github.com/aman-common-coder/",
  },
  {
    name: "LinkedIn",
    iconUrl: linkedin,
    link: "https://www.linkedin.com/in/amankanwar03/",
  },
];

/* =========================
   PROJECTS
========================= */
export const projects = [
  {
    theme: "btn-back-red",
    name: "Food Delivery Application",
    description:
      "Designed and developed a scalable food delivery web application using React. Integrated Swiggy API to fetch live restaurant and menu data, implemented search functionality, and optimized UI for performance and responsiveness.",
    link: "https://github.com/aman-common-coder/-FoodApp",
    tools: ["React.js", "JavaScript", "Tailwind CSS", "Swiggy API"],
  },
  {
    theme: "btn-back-green",
    name: "Netflix GPT",
    description:
      "Built a movie streaming platform with authentication and personalized recommendations powered by GPT. Integrated TMDB API and optimized component rendering for a smooth user experience.",
    link: "https://github.com/aman-common-coder/Netflix-GPT",
    tools: ["React.js", "JavaScript", "Tailwind CSS", "TMDB API", "GPT API"],
  },
  {
    theme: "btn-back-blue",
    name: "Dev Tinder",
    description:
      "Developed a MERN stack developer networking platform enabling users to connect, collaborate, and discover like-minded peers. Implemented REST APIs and scalable data handling.",
    link: "https://github.com/aman-common-coder/devTinder-UI",
    tools: ["React.js", "Node.js", "Express.js", "MongoDB"],
  },
  {
    theme: "btn-back-black",
    name: "MyTube – YouTube Clone",
    description:
      "Created a YouTube clone using the YouTube API that allows users to search, watch, and explore videos with optimized UI and efficient data fetching.",
    link: "https://github.com/aman-common-coder/MyTube-App",
    tools: ["React.js", "JavaScript", "Tailwind CSS", "YouTube API"],
  },
];
