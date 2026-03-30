import { useParams, useNavigate } from "react-router-dom";


// const obj = {
//   "key-name": {},
//   "key2-name": []
// }
// Course data with extended details
const coursesData = {
  "basic-computer-course": {
    title: "Basic Computer Course",
    description: "Master fundamental computer skills and office applications",
    fullDescription:
      "This comprehensive course is designed for beginners who want to build a strong foundation in computer literacy. You'll learn essential skills from basic operations to advanced office applications, preparing you for the modern digital workplace.",
    duration: "3 Months",
    icon: Monitor,
    level: "Beginner",
    students: "1000+",
    price: "NRs 5,000",
    originalPrice: "NRs 7,000",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
    syllabus: [
      "Computer Fundamentals & Operating Systems",
      "File Management & Organization",
      "Microsoft Word - Document Creation",
      "Microsoft Excel - Spreadsheets & Data",
      "Microsoft PowerPoint - Presentations",
      "Internet & Email Basics",
      "Typing Skills & Keyboard Shortcuts",
      "Final Project & Assessment",
    ],
    features: [
      "Hands-on practical training",
      "Industry-experienced instructors",
      "Course completion certificate",
      "Job placement assistance",
    ],
    outcomes: [
      "Confidently operate computers",
      "Create professional documents",
      "Manage data with spreadsheets",
      "Navigate the internet safely",
    ],
  },
  "web-designing": {
    title: "Web Designing",
    description: "Create stunning websites with HTML, CSS, and JavaScript",
    fullDescription:
      "Transform your creative ideas into beautiful, responsive websites. This course covers everything from basic HTML structure to advanced CSS animations and JavaScript interactivity, preparing you for a career in web development.",
    duration: "4 Months",
    icon: Code,
    level: "Intermediate",
    students: "800+",
    price: "NRs 8,000",
    originalPrice: "NRs 10,000",
    image:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80",
    syllabus: [
      "HTML5 Fundamentals & Semantics",
      "CSS3 Styling & Layouts",
      "Responsive Web Design",
      "CSS Animations & Transitions",
      "JavaScript Basics",
      "DOM Manipulation",
      "Bootstrap Framework",
      "Portfolio Project Development",
    ],
    features: [
      "Build real-world projects",
      "Modern design principles",
      "Mobile-first approach",
      "GitHub portfolio setup",
    ],
    outcomes: [
      "Build responsive websites",
      "Write clean HTML/CSS code",
      "Add JavaScript interactivity",
      "Deploy websites online",
    ],
  },
  "graphics-designing": {
    title: "Graphics Designing",
    description: "Design eye-catching graphics with industry-standard tools",
    fullDescription:
      "Unleash your creativity with professional graphic design tools. Learn to create stunning visuals, logos, marketing materials, and digital art using Adobe Creative Suite and other industry-standard software.",
    duration: "3 Months",
    icon: Palette,
    level: "All Levels",
    students: "600+",
    price: "NRs 7,000",
    originalPrice: "NRs 9,000",
    image:
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&q=80",
    syllabus: [
      "Design Principles & Color Theory",
      "Adobe Photoshop Essentials",
      "Adobe Illustrator Mastery",
      "Logo & Brand Identity Design",
      "Social Media Graphics",
      "Print Design & Layout",
      "Digital Art Techniques",
      "Portfolio Development",
    ],
    features: [
      "Adobe Creative Suite training",
      "Real client projects",
      "Design portfolio creation",
      "Industry mentorship",
    ],
    outcomes: [
      "Create professional logos",
      "Design marketing materials",
      "Master photo editing",
      "Build design portfolio",
    ],
  },
  "hardware-networking": {
    title: "Hardware & Networking",
    description:
      "Learn computer hardware, assembly, and networking fundamentals",
    fullDescription:
      "Become a hardware and networking expert. This hands-on course covers computer assembly, troubleshooting, network configuration, and security fundamentals essential for IT support roles.",
    duration: "5 Months",
    icon: Network,
    level: "Intermediate",
    students: "400+",
    price: "NRs 10,000",
    originalPrice: "NRs 13,000",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    syllabus: [
      "Computer Hardware Components",
      "PC Assembly & Disassembly",
      "Operating System Installation",
      "Hardware Troubleshooting",
      "Networking Fundamentals",
      "LAN/WAN Configuration",
      "Network Security Basics",
      "Server Administration Intro",
    ],
    features: [
      "Hands-on hardware lab",
      "Real equipment practice",
      "Troubleshooting skills",
      "Industry certifications prep",
    ],
    outcomes: [
      "Assemble computers",
      "Diagnose hardware issues",
      "Configure networks",
      "Implement security measures",
    ],
  },
  "professional-video-editing": {
    title: "Professional Video Editing",
    description: "Master video editing techniques with professional software",
    fullDescription:
      "Create compelling video content with professional editing techniques. Learn industry-standard software, color grading, audio editing, and visual effects to produce stunning videos for any platform.",
    duration: "4 Months",
    icon: Video,
    level: "All Levels",
    students: "500+",
    price: "NRs 9,000",
    originalPrice: "NRs 12,000",
    image:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80",
    syllabus: [
      "Video Editing Fundamentals",
      "Adobe Premiere Pro Mastery",
      "Color Correction & Grading",
      "Audio Editing & Mixing",
      "Motion Graphics Basics",
      "Visual Effects Introduction",
      "YouTube Content Creation",
      "Professional Showreel Creation",
    ],
    features: [
      "Adobe Premiere Pro training",
      "After Effects basics",
      "Real project editing",
      "Showreel development",
    ],
    outcomes: [
      "Edit professional videos",
      "Apply color grading",
      "Create motion graphics",
      "Build video portfolio",
    ],
  },
  "business-accounting": {
    title: "Business Accounting",
    description:
      "Learn accounting principles and financial management software",
    fullDescription:
      "Master the fundamentals of business accounting and financial management. Learn to use popular accounting software like Tally and understand core concepts essential for business finance roles.",
    duration: "3 Months",
    icon: Calculator,
    level: "Beginner",
    students: "700+",
    price: "NRs 6,000",
    originalPrice: "NRs 8,000",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
    syllabus: [
      "Accounting Fundamentals",
      "Financial Statements",
      "Tally ERP 9 / Prime",
      "GST & Taxation Basics",
      "Inventory Management",
      "Payroll Processing",
      "Banking & Reconciliation",
      "Financial Reporting",
    ],
    features: [
      "Tally software training",
      "Practical case studies",
      "GST compliance training",
      "Job-ready skills",
    ],
    outcomes: [
      "Manage business accounts",
      "Use Tally proficiently",
      "Handle GST filing",
      "Prepare financial reports",
    ],
  },
  "office-management": {
    title: "Office Management",
    description: "Develop essential skills for efficient office administration",
    fullDescription:
      "Become an efficient office administrator with comprehensive training in office procedures, communication, and management software. This course prepares you for administrative roles in any organization.",
    duration: "3 Months",
    icon: Briefcase,
    level: "Beginner",
    students: "550+",
    price: "NRs 5,500",
    originalPrice: "NRs 7,500",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    syllabus: [
      "Office Procedures & Etiquette",
      "Business Communication",
      "MS Office Advanced",
      "Email Management",
      "Calendar & Scheduling",
      "Document Management",
      "Customer Service Skills",
      "Time Management",
    ],
    features: [
      "Soft skills development",
      "Communication training",
      "Real office scenarios",
      "Interview preparation",
    ],
    outcomes: [
      "Manage office operations",
      "Communicate professionally",
      "Organize efficiently",
      "Handle administrative tasks",
    ],
  },
  programming: {
    title: "Programming",
    description: "Learn programming fundamentals and software development",
    fullDescription:
      "Start your journey into software development with this comprehensive programming course. Learn coding fundamentals, problem-solving techniques, and build real applications using popular programming languages.",
    duration: "6 Months",
    icon: Terminal,
    level: "Beginner to Intermediate",
    students: "900+",
    price: "NRs 12,000",
    originalPrice: "NRs 15,000",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    syllabus: [
      "Programming Logic & Algorithms",
      "Python Fundamentals",
      "Data Structures",
      "Object-Oriented Programming",
      "Database & SQL",
      "Web Development Basics",
      "Project Development",
      "Version Control with Git",
    ],
    features: [
      "Multiple language exposure",
      "Hands-on coding practice",
      "Real project development",
      "GitHub portfolio",
    ],
    outcomes: [
      "Write clean code",
      "Solve programming problems",
      "Build applications",
      "Work with databases",
    ],
  },
};
const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const course = coursesData[id];

  if (!course) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">Course Not Found</h1>
          <Button onClick={() => navigate("/#courses")}>Back to Courses</Button>
        </div>
        <Footer />
      </div>
    );
  }

  return <div>Course Details here</div>;
};

export default CourseDetail;
