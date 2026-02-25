import {
  mobile,
  backend,
  web,
  javascript,
  html,
  css,
  reactjs,
  python,
  sql,
  powerbi,
  tableau,
  pandas,
  numpy,
  c,
  r,
  nodejs,
  carrent,
  jobit,
  inkSync,
  tracker,
  socialSphere,
  vega,
  tesla,
  shopify,
  meta,
  starbucks,
  speedvitals,
  initialLetterLogo,
} from "../assets";

const initialLetterIcon = initialLetterLogo;
const remainingLetters = "P";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "skills",
    title: "Skills",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Data Analyst",
    icon: web,
  },
  {
    title: "Business Intelligence Developer",
    icon: mobile,
  },
  {
    title: "Machine Learning Enthusiast",
    icon: backend,
  },
];

const technologies = [
  {
    name: "HTML",
    icon: html,
  },
  {
    name: "CSS",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "Python",
    icon: python,
  },
  {
    name: "SQL",
    icon: sql,
  },
  {
    name: "Power BI",
    icon: powerbi,
  },
  {
    name: "R",
    icon: r,
  },
  {
    name: "C++",
    icon: c,
  },
  
 
  {
    name: "NumPy",
    icon: numpy,
  },
  
  {
    name: "Pandas",
    icon: pandas,
  },
  {
    name: "Tableau",
    icon: tableau,
  },
  
  {
    name: "NodeJs",
    icon: nodejs,
  },
  
  
  {
    name: "Reactjs",
    icon: reactjs,
  },
];

const projects = [
  {
    name: "E-commerce (Poster verse)",
    description:
      "E-commerce allows customers to buy and sell products online anytime and anywhere. It offers convenience, variety, secure payments, and fast delivery. With just a few clicks, shopping becomes easier and smarter.",
    features: [
      "24/7 Availability.",
      "Easy Returns.",
      "Fast Home Delivery.",
     
    ],
    tags: [
      {
        name: "WIX Studio",
        color: "blue-text-gradient",
      },
      {
        name: "HTML",
        color: "green-text-gradient",
      },
      {
        name: "CSS",
        color: "pink-text-gradient",
      },
      
    ],
    image: vega,
    source_code_link: "https://github.com/Zenda-Cross/vega-app",
    live_link: "https://ashwanipatra205.wixstudio.com/fandom",
  },
  {
    name: "FunEarn(Freelancing site)",
    description:
      "It’s often an ** app or online platform** where people play simple games, complete tasks, or check in daily for small rewards..",
    features: [
      "🎮 Play simple games to earn points",

      "📅 Daily check-in bonus.",

      "✅ Complete small tasks (watch ads, surveys, etc.).",

      "🪙 Earn coins or reward points.",

      "🔗 Referral program to invite friends.",

     "💰 Redeem points for cash or gift rewards.",

     "📊 Dashboard to track earnings",

     "🏆 Leaderboard or activity ranking (in some versions)",
     ],
    tags: [
      {
        name: "HTML",
        color: "blue-text-gradient",
      },
      {
        name: "CSS",
        color: "green-text-gradient",
      },
      {
        name: "JAVASCRIPt",
        color: "pink-text-gradient",
      },
      
    ],
    image: carrent,
    source_code_link: "https://github.com/yashwantsinghjaat/funearn",
    live_link: "https://funearn.vercel.app/#pricing",
  },
  {
    name: "Ocean AI ",
    description:
      "Ocean AI is an artificial intelligence system that analyzes marine data to detect, monitor, and solve ocean-related problems such as pollution, overfishing, coral reef damage, and climate change impacts.",
    features: [
      "🔍 Marine Life Detection – Identifies fish species and monitors biodiversity using image recognition.",
      "🪸 Coral Health Monitoring – Analyzes reef conditions through underwater data..",
      "🌡️ Climate Data Analysis – Predicts ocean temperature changes and ecosystem impact..",
    ],
    tags: [
      {
        name: "HTML",
        color: "blue-text-gradient",
      },
      {
        name: "CSS",
        color: "green-text-gradient",
      },
      {
        name: "Netlify",
        color: "pink-text-gradient",
      },
      {
        name: "Tailwind",
        color: "orange-text-gradient",
      },
      {
        name: "NodeJs",
        color: "blue-text-gradient",
      },
    ],
    image: inkSync,
    source_code_link: "https://github.com/himanshu8443/InkSync",
    live_link: "https://oceanographicai.netlify.app/",
  },
  {
    name: "Cyclistic",
    description:
      "This project analyzes Cyclistic bike-share data to identify behavioral differences between casual riders and annual members. Using data analytics techniques, I explored usage patterns and generated data-driven strategies to convert casual riders into long-term members, helping increase company revenue and customer retention.",
    features: [
      "📊 Data Cleaning & Preparation – Processed large ride datasets by removing null values, duplicates, and inconsistencies..",
      "📈 Exploratory Data Analysis (EDA) – Analyzed ride duration, peak hours, weekdays vs weekends, and seasonal trends.",
      "📅 Trend & Pattern Identification – Identified that casual riders ride more on weekends and for longer durations.",
      "💡 Business Recommendations – Suggested targeted marketing strategies, weekend membership discounts, and loyalty campaigns to convert casual riders into annual members.",
      "📑 Data Visualization – Created dashboards and visual reports to present insights clearly.",
      
    ],
    tags: [
      {
        name: "Tableau",
        color: "blue-text-gradient",
      },
      {
        name: "R",
        color: "green-text-gradient",
      },
      {
        name: "Excel",
        color: "pink-text-gradient",
      },
      
    ],
    image: socialSphere,
    source_code_link: "https://github.com/himanshu8443/SocialSphere",
    live_link: "file:///C:/Users/Ashwani%20Patra/Downloads/PROJECTS/PROJECT%201%20(%20CYCLISTIC)/REPORT%20OF%20ANALYSIS/BUSINESS-ANALYSIS.html",
  },
];

const experiences = [
  {
    title: "Frontend Developer Intern",
    company_name: "SpeedVitals",
    icon: speedvitals,
    iconBg: "#383E56",
    date: "Feb 2025 - April 2025",
    points: [
      "Architected and developed the Real User Monitoring (RUM) web application from scratch using React, Vite, and Tailwind CSS.",
      "Integrated Apache Charts to visualise complex performance datasets, providing actionable insights for business clients.",
      "Collaborated with design and backend teams to integrate new features and enhance user experience.",
      "Tech Stack - React, Tailwind, Vite, Apache Charts.",
    ],
  },
  {
    title: "Full Stack Developer",
    company_name: "SpeedVitals",
    icon: speedvitals,
    iconBg: "#383E56",
    date: "April 2025 - Present",
    points: [
      "Spearheaded the migration of the core platform from Sails.js to Next.js, reducing page load times and improving Core Web Vitals scores.",
      "Implemented Server-Side Rendering (SSR) and Static Site Generation (SSG), resulting in a measurable boost in SEO rankings and faster Time to First Byte (TTFB).",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

export {
  services,
  technologies,
  experiences,
  testimonials,
  projects,
  initialLetterIcon,
  remainingLetters,
};
