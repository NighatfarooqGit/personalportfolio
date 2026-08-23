// All imagery now lives in /public/images so files can be swapped by simply
// dropping a same-named file in that folder — no code changes required.
// Extensions assumed: photos = .jpg, video = .mp4. If your real file has a
// different extension, either rename it to match or update the path below.
const asset = (name) => `/images/${name}`;

export const heroPhotos = [
  asset("Nighat_Farooq.jpeg"),
  asset("war1.png"),
  asset("fab1.jpeg"),
  asset("res1.png"),
];

export const aboutThumbs = [asset("war3.png"), asset("fab2.jpeg")];

export const storyImage = asset("Nighat_Farooq.jpeg");

export const interstitialImage = asset("war1.png");

export const services = [
  {
    id: "01",
    name: "Full-Stack Development",
    tags: [
      "React",
      "React Native",
      "Spring Boot",
      "Node.js",
      "PostgreSQL",
      "REST APIs",
    ],
  },
  {
    id: "02",
    name: "AI-Powered Features",
    tags: ["TensorFlow", "OpenCV", "Hugging Face", "MediaPipe"],
  },
  {
    id: "03",
    name: "Mobile App Engineering",
    tags: ["React Native", "Socket.io", "FastAPI", "MVC"],
  },
  {
    id: "04",
    name: "Cloud & DevOps",
    tags: ["AWS S3", "EC2", "Lambda", "Cloudinary"],
  },
  {
    id: "05",
    name: "Product QA & Delivery",
    tags: ["MySQL", "MongoDB", "Testing", "Debugging"],
  },
];

export const skillCategories = [
  {
    title: "Languages",
    skills: [
      { name: "Java", icon: "java.png" },
      { name: "Python", icon: null },
      { name: "JavaScript", icon: "javascript.png" },
      { name: "HTML", icon: null },
      { name: "CSS", icon: null },
      { name: "PHP", icon: null },
    ],
    hexColor: "rgba(59, 130, 246, 0.6)", // blue
  },
  {
    title: "Frameworks",
    skills: [
      { name: "React", icon: "react.png" },
      { name: "React Native", icon: "react.png" }, // fallback to react
      { name: "Spring Boot", icon: "springboot.png" },
      { name: "TensorFlow", icon: "tensorflow.png" },
      { name: "FastAPI", icon: "fastapi.png" },
      { name: "MediaPipe", icon: "mediapipe.png" },
    ],
    hexColor: "rgba(168, 85, 247, 0.6)", // purple
  },
  {
    title: "Backend & DB",
    skills: [
      { name: "Node.js", icon: "nodejs.png" },
      { name: "MySQL", icon: "mysql.png" },
      { name: "PostgreSQL", icon: "postgressql.png" },
      { name: "MongoDB", icon: "mongodb.png" },
      { name: "REST APIs", icon: null },
      { name: "MVC Arch", icon: null },
    ],
    hexColor: "rgba(16, 185, 129, 0.6)", // emerald
  },
  {
    title: "Cloud & DevOps",
    skills: [
      { name: "AWS", icon: null },
      { name: "Cloudinary", icon: "cloudinary.png" },
    ],
    hexColor: "rgba(249, 115, 22, 0.6)", // orange
  },
  {
    title: "AI & CV Tools",
    skills: [
      { name: "OpenCV", icon: null },
      { name: "JavaCV", icon: null },
      { name: "Hugging Face", icon: "huggingface.png" },
    ],
    hexColor: "rgba(239, 68, 68, 0.6)", // red
  },
  {
    title: "AI Agents & Tools",
    skills: [
      { name: "kiro", icon: "kiro.png" },
      { name: "cursor", icon: null },
      { name: "codex", icon: null },
      { name: "claude", icon: "claude.png" },
      { name: "antigravity", icon: "antigravity.png" },
    ],
    hexColor: "rgba(99, 102, 241, 0.6)", // indigo
  },
];

export const workThumbs = [
  asset("fab3.jpeg"),
  asset("res2.png"),
  asset("war9.png"),
  asset("wa12.png"),
];

// Each project can optionally include a `video` field. When present, the
// featured spread renders an autoplaying, muted, looping <video> instead of
// a static <img>. Set `video: null` to leave the slot as an image only.
export const featuredProjects = [
  {
    title: "WARDROVA\nCAP CUSTOMIZATION\n& ORDERING",
    type: "web",
    link: "https://wardrova.vercel.app/",
    description:
      "A full-stack MERN cap customization store with an interactive 3D GLB viewer so customers can design and preview caps before ordering, backed by Cloudinary asset management and a full admin CRUD panel.",
    image: asset("war5.png"),
    video: "https://res.cloudinary.com/dbh8ioxbs/video/upload/v1787508640/wardrovavid.mp4",
  },
  {
    title: "FABSTITCH\nAI TAILORING\n& FABRIC MARKET",
    type: "app",
    description:
      "An all-in-one platform connecting customers, tailors, fabric vendors, and textile designers — with AI-powered body measurements, real-time chat, portfolio showcasing, and full order tracking. Built with React Native, Node.js, MongoDB, and FastAPI.",
    image: asset("fab4.jpeg"),
    video: "https://res.cloudinary.com/dbh8ioxbs/video/upload/v1787509013/fabvideo.mp4",
  },
  {
    title: "RESTAURANT\nORDERING &\nMENU PLATFORM",
    type: "web",
    description:
      "A full-stack restaurant ordering experience covering live menu browsing, cart management, and order tracking, paired with an admin dashboard for managing menu items and incoming orders in real time.",
    image: asset("res3.png"),
    video: "https://res.cloudinary.com/dbh8ioxbs/video/upload/v1787509009/resturant-site.mp4",
  },
];

// Repurposed as project/role highlights rather than client testimonials.
export const testimonials = [
  {
    quote:
      "Contributing features and fixes to a live production product — React on the frontend, Spring Boot services and PostgreSQL underneath, across a multi-microservice codebase.",
    name: "Thathal ITS",
    role: "Associate Software Engineer, Current",
    tag: "Full-Stack Development",
  },
  {
    quote:
      "Built an AI tailoring and fabric marketplace with real-time chat, order tracking, and AI-powered body measurements for a genuinely multi-sided user base.",
    name: "FabStitch",
    role: "Personal Project",
    tag: "AI-Powered Features",
  },
  {
    quote:
      "Shipped a MERN cap customization store with a live 3D GLB preview, Cloudinary-backed assets, and a complete admin panel for catalog and order management.",
    name: "Wardrova",
    role: "Personal Project",
    tag: "Mobile App Engineering",
  },
];

export const navLinks = ["Home", "About", "Skills", "Work"];

export const profile = {
  name: "Nighat Farooq",
  role: "Application Developer",
  tagline: "AI-Powered Apps · Full-Stack Engineer",
  location: "Rawalpindi, Pakistan",
  status: "Open To Work",
  email: "nighatfarooq994@gmail.com",
  phone: "+92-318-5113215",
  site: "nighatfarooqdev.netlify.app",
  github: "github.com/NighatfarooqGit",
};
