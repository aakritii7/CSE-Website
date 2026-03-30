import arrowIcon from '../assets/arrow.svg';
// import computerIcon from '../assets/computer.svg';
// import htmlIcon from '../assets/html.svg';
// import paintIcon from '../assets/paint-board.svg';
// import networkIcon from '../assets/network.svg';
// import bussinessIcon from '../assets/business-center-outline.svg';
// import curlyIcon from '../assets/curly-brackets-remix.svg';
// import calculatorIcon from '../assets/calculator.svg';
// import videoIcon from '../assets/video.svg';



import { PiCalculatorBold } from "react-icons/pi";
import { RiComputerLine } from "react-icons/ri";
import { FaCode } from "react-icons/fa6";
import { TfiPalette } from "react-icons/tfi";
import { FaNetworkWired } from "react-icons/fa";
import { CiVideoOn } from "react-icons/ci";
import { MdOutlineBusinessCenter } from "react-icons/md";
import { BiCodeCurly } from "react-icons/bi";
import { FaArrowRightLong } from "react-icons/fa6";






export const courseData = [
    {
        id: 1,
        title: "Basic Computer Course",
        slug: "basic-computer-course",
        heading: "Master fundamental computer skills and office application",
        img: <RiComputerLine />,
        bg: "blue",
        month: "3 Months",
        duration: "Duration",
        detail: "View Details",
        arrow: <FaArrowRightLong />,
        student: "1000+ Students",
        level: "Beginner",
        aboutThisCoursePara: "This comprehensive course is designed for beginners who want to build a strong foundation in computer literacy. You'll learn essential skills from basic operations to advanced office applications, preparing you for the modern digital workplace.",
        syallabus: [
            "Computer Fundamentals & Operating System ",
            "File Management & Organization",
            "Microsoft Word - Document Creation",
            "Microsoft Excel - Spreedsheets & Data",
            "Microsoft PowerPoint - Presentations",
            "Internet & Email Basics",
            "Typing Skills & Keyboars Shortcuts",
            "Final Project & Assessment"
        ],
        achivement: [
            "Confidently operate computers",
            "Create professional documents",
            "Manage data with spreadsheets",
            "Navigate the internet safely"
        ],
        discountCard:
        {
            heading: "Course Fee",
            originalPrice: "NRs.5,000",
            discountPrice: "NRs.3,500",
            savingPercent: "Save 29% Off"
        },

        goals: [
            "Hands-on practical training",
            "Industry-experienced instructors",
            "Course completion certificate",
            "Job placement assistance",
        ],

        infos: [
            {
                key: "Duration",
                value: "3 months"
            },
            {
                key: "Level",
                value: "Begineer"
            },
            {
                key: "Students",
                value: "1000+",
            },
            {
                key: "Certificate",
                value: "Yes",
            }
        ]
    },
    {
        id: 2,
        title: "Web Designing",
        slug: "web-designing",
        heading: "Create stunning website with HTML, CSS, and Javascript",
        img: <FaCode />,
        bg: "green",
        month: "4 Months",
        duration: "Duration",
        detail: "View Details",
        arrow: arrowIcon,
        aboutThisCoursePara: "Transform your creative ideas into beautiful, responsive websites. This course covers everything from basic HTML structure to advanced CSS animations and JavaScript interactivity, preparing you for a career in web development.",
        syallabus: [
            "HTML5 Fundamentals & Semantics",
            "CSS3 Styling & Layouts",
            "Responsive Web Design",
            "CSS Animations & Transitions",
            "JavaScript Basics",
            "DOM Manipulation",
            "Bootstrap Framework",
            "Portfolio Project Development",
        ],
        achivement: [
            "Build real-world projects",
            "Modern design principles",
            "Mobile-first approach",
            "GitHub portfolio setup",
        ],
        discountCard:
        {
            heading: "Course Fee",
            originalPrice: "NRs.10,000",
            discountPrice: "NRs.8,000",
            savingPercent: "Save 20% Off"
        },
        goals: [
            "Build responsive websites",
            "Write clean HTML/CSS code",
            "Add JavaScript interactivity",
            "Deploy websites online",
        ],
        infos: [
            {
                key: "Duration",
                value: "4 months"
            },
            {
                key: "Level",
                value: "Intermediate"
            },
            {
                key: "Students",
                value: "800+",
            },
            {
                key: "Certificate",
                value: "Yes",
            }
        ]
    },
    {
        id: 3,
        title: "Graphics Designing",
        slug: "graphics-designing",
        heading: "Design eye-catching graphics with industry standard tools",
        img: <TfiPalette />,
        bg: "red",
        month: "3 Months",
        duration: "Duration",
        detail: "View Details",
        arrow: arrowIcon,
        aboutThisCoursePara: "Unleash your creativity with professional graphic design tools. Learn to create stunning visuals, logos, marketing materials, and digital art using Adobe Creative Suite and other industry-standard software.",
        syallabus: [
            "Design Principles & Color Theory",
            "Adobe Photoshop Essentials",
            "Adobe Illustrator Mastery",
            "Logo & Brand Identity Design",
            "Social Media Graphics",
            "Print Design & Layout",
            "Digital Art Techniques",
            "Portfolio Development",
        ],
        achivement: [
            "Adobe Creative Suite training",
            "Real client projects",
            "Design portfolio creation",
            "Industry mentorship",
        ],
        discountCard:
        {
            heading: "Course Fee",
            originalPrice: "NRs.9,000",
            discountPrice: "NRs.7,000",
            savingPercent: "Save 20% Off"
        },
        goals: [
            "Create professional logos",
            "Design marketing materials",
            "Master photo editing",
            "Build design portfolio",
        ],
        infos: [
            {
                key: "Duration",
                value: "3 months"
            },
            {
                key: "Level",
                value: "All Levels"
            },
            {
                key: "Students",
                value: "600+",
            },
            {
                key: "Certificate",
                value: "Yes",
            }
        ]

    },
    {
        id: 4,
        title: "Hardware and Networking",
        slug: "hardware&networking",
        heading: "Learn computer hardware,assembly, and networking fundamentals",
        img: <FaNetworkWired />,
        bg: "cyan",
        month: "5 Months",
        duration: "Duration",
        detail: "View Details",
        arrow: arrowIcon,
        aboutThisCoursePara: "Become a hardware and networking expert. This hands-on course covers computer assembly, troubleshooting, network configuration, and security fundamentals essential for IT support roles.",
        syallabus: [
            "Computer Hardware Components",
            "PC Assembly & Disassembly",
            "Operating System Installation",
            "Hardware Troubleshooting",
            "Networking Fundamentals",
            "LAN/WAN Configuration",
            "Network Security Basics",
            "Server Administration Intro",
        ],
        achivement: [
            "Hands-on hardware lab",
            "Real equipment practice",
            "Troubleshooting skills",
            "Industry certifications prep",
        ],
        discountCard:
        {
            heading: "Course Fee",
            originalPrice: "NRs.10,000",
            discountPrice: "NRs.13,000",
            savingPercent: "Save 23% Off"
        },
        goals: [
            "Assemble computers",
            "Diagnose hardware issues",
            "Configure networks",
            "Implement security measures",
        ],
        infos: [
            {
                key: "Duration",
                value: "5 Months"
            },
            {
                key: "Level",
                value: "Intermediate"
            },
            {
                key: "Students",
                value: "400+",
            },
            {
                key: "Certificate",
                value: "Yes",
            }
        ]
    },
    {
        id: 5,
        title: "Professional Video Editing",
        slug: "professional-video-editing",
        heading: "Master video editing techniques with professional software",
        img: <CiVideoOn />,
        bg: "orange",
        month: "4 Months",
        duration: "Duration",
        detail: "View Details",
        arrow: arrowIcon,
        aboutThisCoursePara: "Create compelling video content with professional editing techniques. Learn industry-standard software, color grading, audio editing, and visual effects to produce stunning videos for any platform.",
        syallabus: [
            "Video Editing Fundamentals",
            "Adobe Premiere Pro Mastery",
            "Color Correction & Grading",
            "Audio Editing & Mixing",
            "Motion Graphics Basics",
            "Visual Effects Introduction",
            "YouTube Content Creation",
            "Professional Showreel Creation",
        ],
        achivement: [
            "Adobe Premiere Pro training",
            "After Effects basics",
            "Real project editing",
            "Showreel development",
        ],
        discountCard:
        {
            heading: "Course Fee",
            originalPrice: "NRs.12,000",
            discountPrice: "NRs.9,000",
            savingPercent: "Save 25% Off"
        },
        goals: [
            "Edit professional videos",
            "Apply color grading",
            "Create motion graphics",
            "Build video portfolio",
        ],
        infos: [
            {
                key: "Duration",
                value: "4 Months"
            },
            {
                key: "Level",
                value: "Intermediate"
            },
            {
                key: "Students",
                value: "500+",
            },
            {
                key: "Certificate",
                value: "Yes",
            }
        ]
    },
    {
        id: 6,
        title: "Bussiness Accounting",
        slug: "business-accounting",
        heading: "Learn accounting principles and financial management software",
        img: <PiCalculatorBold />,
        bg: "purple",
        month: "3 Months",
        duration: "Duration",
        detail: "View Details",
        arrow: arrowIcon,
        aboutThisCoursePara: "Create compelling video content with professional editing techniques. Learn industry-standard software, color grading, audio editing, and visual effects to produce stunning videos for any platform.",
        syallabus: [
            "Video Editing Fundamentals",
            "Adobe Premiere Pro Mastery",
            "Color Correction & Grading",
            "Audio Editing & Mixing",
            "Motion Graphics Basics",
            "Visual Effects Introduction",
            "YouTube Content Creation",
            "Professional Showreel Creation",
        ],
        achivement: [
            "Adobe Premiere Pro training",
            "After Effects basics",
            "Real project editing",
            "Showreel development",
        ],
        discountCard:
        {
            heading: "Course Fee",
            originalPrice: "NRs.12,000",
            discountPrice: "NRs.9,000",
            savingPercent: "Save 25% Off"
        },
        goals: [
            "Edit professional videos",
            "Apply color grading",
            "Create motion graphics",
            "Build video portfolio",
        ],
        infos: [
            {
                key: "Duration",
                value: "4 Months"
            },
            {
                key: "Level",
                value: "Intermediate"
            },
            {
                key: "Students",
                value: "500+",
            },
            {
                key: "Certificate",
                value: "Yes",
            }
        ]
    },
    {
        id: 7,
        title: "Office Management",
        slug: "office-management",
        heading: "Develop essential skills for efficient office administration",
        img: <MdOutlineBusinessCenter />,
        bg: "gray",
        month: "3 Months",
        duration: "Duration",
        detail: "View Details",
        arrow: arrowIcon,
        aboutThisCoursePara: "Become an efficient office administrator with comprehensive training in office procedures, communication, and management software. This course prepares you for administrative roles in any organization.",
        syallabus: [
            "Office Procedures & Etiquette",
            "Business Communication",
            "MS Office Advanced",
            "Email Management",
            "Calendar & Scheduling",
            "Document Management",
            "Customer Service Skills",
            "Time Management",
        ],
        achivement: [
            "Soft skills development",
            "Communication training",
            "Real office scenarios",
            "Interview preparation",
        ],
        discountCard:
        {
            heading: "Course Fee",
            originalPrice: "NRs.7,500",
            discountPrice: "NRs.5,500",
            savingPercent: "Save 25% Off"
        },
        goals: [
            "Manage office operations",
            "Communicate professionally",
            "Organize efficiently",
            "Handle administrative tasks",
        ],
        infos: [
            {
                key: "Duration",
                value: "4 Months"
            },
            {
                key: "Level",
                value: "Beginner"
            },
            {
                key: "Students",
                value: "550+",
            },
            {
                key: "Certificate",
                value: "Yes",
            }
        ]
    },
    {
        id: 8,
        title: "Programming",
        slug: "programming",
        heading: "Learn programming fundamentala and software development",
        img: <BiCodeCurly />,
        bg: "pink",
        month: "6 Months",
        duration: "Duration",
        detail: "View Details",
        arrow: arrowIcon,
        aboutThisCoursePara: "Start your journey into software development with this comprehensive programming course. Learn coding fundamentals, problem-solving techniques, and build real applications using popular programming languages.",
        syallabus: [
            "Programming Logic & Algorithms",
            "Python Fundamentals",
            "Data Structures",
            "Object-Oriented Programming",
            "Database & SQL",
            "Web Development Basics",
            "Project Development",
            "Version Control with Git",
        ],
        achivement: [
            "Multiple language exposure",
            "Hands-on coding practice",
            "Real project development",
            "GitHub portfolio",
        ],
        discountCard:
        {
            heading: "Course Fee",
            originalPrice: "NRs.15,000",
            discountPrice: "NRs.12,000",
            savingPercent: "Save 25% Off"
        },
        goals: [
            "Write clean code",
            "Solve programming problems",
            "Build applications",
            "Work with databases",
        ],
        infos: [
            {
                key: "Duration",
                value: "6 Months"
            },
            {
                key: "Level",
                value: "Beginner to Intermediate"
            },
            {
                key: "Students",
                value: "900+",
            },
            {
                key: "Certificate",
                value: "Yes",
            }
        ]

    },
]
