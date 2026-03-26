import { Icons } from "@/components/icons";
import { HomeIcon, Target } from "lucide-react";

export const DATA = {
  name: "Kamlesh Sah",
  initials: "KS",
  url: "https://sahkamlesh.com.np",
  location: "Kathmandu, Dillibazar",
  locationLink: "https://www.google.com/maps/place/kathmandu,+Dillibazar",
  description:
    "Future Software Engineer. Writes code that sometimes behaves. Helps businesses and students get online. Travels to “find inspiration” (and snacks). Very active on Instagram.",
  summary:
    "Final-year BSc Computing student pretending to be a seasoned IT professional (and doing a decent job of it). Loves crafting digital things that actually work, wrangling code into submission, and occasionally touching grass while traveling to ‘find inspiration’—or just a good cup of coffee.",
  avatarUrl: "/me.png",
  skills: [
    "React",
    "Next.js",
    "Typescript",
    "Node.js",
    "Python",
    "Postgres",
    "Docker",
    "Java",
    "C++",
    "GSAP"
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
  ],
  contact: {
    email: "Sahk5858@gmail.com",
    tel: "+977 9814025995",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/visnusah",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/kamleshsah/",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/techno_sah",
        icon: Icons.x,
        navbar: true,
      },
      instagram: {
        name: "Instagram",
        url: "https://www.instagram.com/kamleshsah514/",
        icon: Icons.instagram,
        navbar: true,
      },
      Youtube: {
        name: "Youtube",
        url: "https://www.sahkamlesh.com.np",
        icon: Icons.youtube,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:Sahk5858@gmail.com",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "viz-journal",
      href: "https://github.com/visusah/viz-journal",
      badges: [],
      location: "Kathmandu, Nepal",
      title: "Full Stack Developer (Fun Project)",
      logoUrl: "/viz-journal.png",
      start: "Dec 2025",
      end: "Jan 2026",
      description:
        "A minimalist digital sanctuary architected to bridge the precision of computer science with the organic chaos of the natural world.",
    },
    {
      company: "Freelancing in local market",
      href: "#",
      badges: [],
      location: "Remote",
      title: "Portfolio designer and developer",
      logoUrl: "/local.png",
      start: "February 2025",
      end: "Currently",
      description:
        "Implemented the design and development of various portfolio websites for clients, utilizing modern web technologies and best practices.",
    },
    {
      company: "Whisper Box",
      href: "https://github.com/Visnusah/WHISPER_BOX",
      badges: [],
      location: "Kathmandu, Nepal",
      title: "Full Stack Developer",
      logoUrl: "/Whisper.png",
      start: "July 2025",
      end: "August 2025",
      description:
        "Whisper Box is a modern social media platform that allows users to share their thoughts, ideas, and experiences in a safe and welcoming environment. Built with React and Node.js, this platform focuses on community engagement while maintaining user privacy and security.",
    },
    {
      company: "PhotoBazaar",
      href: "https://github.com/visusah/photobazaar",
      badges: [],
      location: "Kathmandu, Nepal",
      title: "Full Stack Developer (Personal Project)",
      logoUrl: "/photobazar.svg",
      start: "May 2025",
      end: "July 2025",
      description:
        "A complete photo marketplace application where users can buy and sell high-quality photos. Built with React.js frontend and Express.js backend.",
    },
  ],
  education: [
    {
      school: "University of Coventry",
      href: "https://www.coventry.ac.uk/",
      degree: "Bachelor's Degree of Computer Science (BCS)",
      logoUrl: "/coventry.png",
      start: "2024",
      end: "2027",
    },
    {
      school: "Mithila Institute of Technology",
      href: "#",
      degree: "Intermediate in Science (ISc) Computer Science",
      logoUrl: "/mit.png",
      start: "2021",
      end: "2023",
    },
  ],
  projects: [
    {
      title: "Whisper Box",
      href: "https://github.com/Visnusah/WHISPER_BOX",
      dates: "July 2025 - August 2025",
      active: true,
      description:
        "Whisper Box is a modern social media platform that allows users to share their thoughts, ideas, and experiences in a safe and welcoming environment. Built with React and Node.js, this platform focuses on community engagement while maintaining user privacy and security.",
      technologies: [
        "React 18",
        "React Router DOM",
        "Tailwind CSS",
        "Lucide React",
        "Magic UI",
        "Vite",
        "Node.js",
        "Express.js",
      ],
      links: [
        {
          type: "Github",
          href: "https://github.com/Visnusah/WHISPER_BOX",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video:
        "https://res.cloudinary.com/dbjnojx6e/video/upload/v1755084725/Whisperbox_tfxj9j.mov",
    },
    {
      title: "Photobazaar",
      href: "https://github.com/visusah/photobazaar",
      dates: "May 2025 - July 2025",
      active: true,
      description:
        "A complete photo marketplace application where users can buy and sell high-quality photos. Built with React.js frontend and Express.js backend.",
      technologies: [
        "React.js",
        "TailwindCSS",
        "PostgreSQL",
        "TailwindCSS",
        "Framer Motion",
        "Express.js",
        "Nodemailer",
      ],
      links: [
        {
          type: "Website",
          href: "https://github.com/visusah/photobazaar",
          icon: <Icons.globe className="size-3" />,
          target: "_blank",
        },
        {
          type: "Source",
          href: "https://github.com/visusah/photobazaar",
          icon: <Icons.github className="size-3" />,
          target: "_blank",
        },
      ],
      image: "",
      video: "https://res.cloudinary.com/dbjnojx6e/video/upload/v1755084949/Photobazaar_sv38v7.mov",
    },
    {
      title: "Smooth Scrolling Website",
      href: "https://smooth-scroll-animation-vert.vercel.app/",
      dates: "October 2024 - October 2024",
      active: true,
      description:
        "This project showcases a smooth-scrolling animated website built using GSAP, ScrollTrigger, and Lenis. The site features scale-down images with horizontal movement and seamless transitions.",
      technologies: [
        "HTML",
        "JavaScript",
        "GSAP",
        "ScrollTrigger",
        "Lenis",
        "TailwindCSS",
      ],
      links: [
        {
          type: "Website",
          href: "https://smooth-scroll-animation-vert.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Visnusah/smooth_scroll_animation",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "https://res.cloudinary.com/dbjnojx6e/video/upload/v1755083776/consisedev_jtwgpz.mp4",
    },
    {
      title: "Viz Journal - personal project",
      href: "https://github.com/Visnusah/viz-journal",
      dates: "Nov 2025 - Dec 2025",
      active: true,
      description:
        "A minimalist digital sanctuary architected to bridge the precision of computer science with the organic chaos of the natural world.",
      technologies: [
        "Next.js",
        "Typescript",
        "PostgreSQL",
        "Prisma",
        "TailwindCSS",
        "Shadcn UI",
        "Magic UI",
        "Stripe",
        "Cloudflare Workers",
      ],
      links: [
        {
          type: "Website",
          href: "https://viz-journal.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video:    "https://res.cloudinary.com/dbjnojx6e/video/upload/v1767322274/viz_tei1yz.mov",
    },
  ],
  curiosity: [
    // 
  ],
} as const;
