import React from 'react'
import laxmiSirImage from '../assets/Laxmi Prasad Aryal.jpg';
import SankalpaSirImage from '../assets/Sankalpa Prasai (2).jpg';
import ManagerImage from '../assets/Managar.jpg';
import Bibek from '../assets/Bibek Shrestha.jpg';
import Resham from '../assets/Resam Sharma.jpg';
import Sujit from '../assets/Sujit Kafle.jpg';
import Bishwash from '../assets/Biswash Chaudhary.jpg';
import Anish from '../assets/Anish Basnet.jpg';
import Ajit from '../assets/Ajit Gaire User.png';
import Pratik from '../assets/Pratik Gurung User.png';
import Saroj from '../assets/Saroj Rai.JPG';


import { MdOutlineBusinessCenter } from "react-icons/md";
import { RiGraduationCapLine } from "react-icons/ri";
import { BsQuote } from "react-icons/bs";



export const aboutTeam = [
        [
            {
                img: ManagerImage,
                slug:"shankar-details",
                name: "Shankar Bhattarai",
                title: "Manager",
                icon: <MdOutlineBusinessCenter />,
                scope: "Management",
                experience: "18+ Years Experience",
                para: "Oversees daily operations and ensures smooth functioning of all departments. He brings strong organizational skills and leadership to drive the institute's growth and success.",
                st1: "Operation Management",
                st2: "Team Leadership",
                st3: "+2",
                qualification:[
                        "MBA in IT Management",
                        "Certified IT Trainer",
                        "MCA"
                    ],
                    specializations:[
                        "Operation Management",
                        "Team Leadership",
                        "Strategic Planning",
                        "Resource Allocation"
                    ],
                    quote: <BsQuote />,
                    pointOfView: "Effective management is about empowering people to achive their best."

            },

            {
                img: SankalpaSirImage,
                slug: "sankalpa-prasai",
                name: "Sankalpa Prasai",
                title: "Hardware & Networking Lead",
                icon: <MdOutlineBusinessCenter />,
                scope: "Infrastructure",
                experience: "9+ Years Experience",
                para: "Expert in computer hardware and network infrastructor. He leads our hardware lab and networking courses, helping students master system assembly, troubleshooting, and network administration.",
                st1: "Network Administration",
                st2: "Hardware Troubleshooting",
                st3: "+2",
                qualification:[
                        "MBA in IT Management",
                        "Certified IT Trainer",
                        "MCA"
                    ],
                    specializations:[
                        "Network Administration",
                        "Hardware Troubleshooting",
                        "System Assembly",
                        "Hardware Maintenance"
                    ],
                    quote: <BsQuote />,
                    pointOfView: "Understanding hardware is the foundation of all computing knowledge."
            }
        ],
        [
            {
                    slug: "laxmi-details",
                    heading: "LeaderShip",
                    title: "Director & Founder",
                    img: laxmiSirImage,
                    name: "Laxmi Prasad Aryal",
                    icon: <MdOutlineBusinessCenter />,
                    scope: "Management",
                    iconGraduation: <RiGraduationCapLine />,
                    experience: "22+ Years Experience",
                    para: "A visionary leader with over 15 years of experience in IT education. Founded the Center for Software Education with a mission to bridge the digital divide and empower youth with technology skills.",
                    st1: "Strategic Planning",
                    st2: "IT Education",
                    st3: "+1",
                    qualification:[
                        "MBA in IT Management",
                        "Certified IT Trainer",
                        "MCA"
                    ],
                    specializations:[
                        "Strategic Planning",
                        "IT Education",
                        "Business Development"
                    ],
                    quote: <BsQuote />,
                    pointOfView: "Education is the passport to the future for tomorrow belongs to those who prepare for it today."
                }

        ],
        [
            {
                img: Bibek,
                slug:"bibek-details",
                name: "Bibek Shrestha",
                title: "Senior Accounting Instructor",
                icon: <MdOutlineBusinessCenter />,
                scope: "Business Studies",
                experience: "9+ Years Experience",
                para: "Experienced accounting professional with expertise in financial management, taxation, and accounting software. Passionate about making accounting concepts easy to understand.",
                st1: "Financial Accounting",
                st2: "Tally ERP",
                st3: "Tax Management",
                st4: "+1",
                qualification:[
                        "MBA in IT Finance",
                        "Certified IT Trainer",
                        "MCA"
                    ],
                    specializations:[
                        "Financial Accounting",
                        "Tally ERP",
                        "Tax Management",
                        "Payroll"
                    ],
                    quote: <BsQuote />,
                    pointOfView: "Numbers tell a story; I teach students how to read it."
            },
            {
                img: Resham,
                slug: "resham-details",
                name: "Resham Sharma",
                title: "Creative Media Trainer",
                icon: <MdOutlineBusinessCenter />,
                scope: "Design & Media",
                experience: "15+ Years Experience",
                para: "Creative professional specializing in graphics design and video editing, Brings hands-on industry experience to help students develop their creative skills.",
                st1: "Adobe Photoshop",
                st2: "Premiere Pro",
                st3: "InDesign",
                st4: "+1",
                qualification:[
                        "MBA in Finance",
                        "Certified IT Trainer",
                        "MCA"
                    ],
                    specializations:[
                        "Adobe Photoshop",
                        "Premiere Pro",
                        "InDesign",
                        "After Effects"
                    ],
                    quote: <BsQuote />,
                    pointOfView: "Creativity is intelligence having fun."
            },
            {
                img: Sujit,
                slug: "sujit-details",
                name: "Sujit Kafle",
                title: "Office Managemnet Trainer",
                icon: <MdOutlineBusinessCenter />,
                scope: "Office Automation",
                experience: "8+ Years Experience",
                para: "Microsoft Office specialist with expertise in advanced Excel, PowerPoint, and office automation. Focuses on practical skills for workplace productivity.",
                st1: "MS Excel Advanced",
                st2: "PowerPoint",
                st3: "Office Automation",
                st4: "+1",
                qualification:[
                        "BCA",
                        "Certified IT Trainer",
                        "MCA"
                    ],
                    specializations:[
                        "MS Excel Advanced",
                        "PowerPoint",
                        "Office Automation",
                        "Google Workspace"
                    ],
                    quote: <BsQuote />,
                    pointOfView: "Productivity is not about being busy, it's about being effective."
            },
            {
                img: Bishwash,
                slug: "bishwash-details",
                name: "Biswash Chaudhary",
                title: "Business Accounting Trainer",
                icon: <MdOutlineBusinessCenter />,
                scope: "Business Studies",
                experience: "12+ Years Experience",
                para: "Skilled accounting trainer with deep knowledge of Tally and business accounting practices. Focuses on practical skills that prepare students for real-world accounting roles.",
                st1: "Business Accounting",
                st2: "GST Filling",
                st3: "Tally ERP",
                st4: "+1",
                qualification:[
                        "BBA",
                        "Certified IT Trainer",
                        "MCA"
                    ],
                    specializations:[
                        "Business Accounting",
                        "Manual Accounting",
                        "Tally ERP",
                        "Tax/VAT",
                    ],
                    quote: <BsQuote />,
                    pointOfView: "Accounting is the language of business."
            },
            {
                img: Anish,
                slug: "anish-details",
                name: "Anish Basnet",
                title: "Hardware & Networking Specialist",
                icon: <MdOutlineBusinessCenter />,
                scope: "Infrastructure",
                experience: "3+ Years Experience",
                para: "Expert in computer hardware, networking and system administration. Hands-on professional with experience in IT infrastructure setup and maintenance.",
                st1: "Hardware Troubleshooting",
                st2: "Network Administration",
                st3: "+2",
                qualification:[
                        "MBA in Finance",
                        "Certified IT Trainer",
                        "MCA"
                    ],
                    specializations:[
                        "Hardware Troubleshooting",
                        "Network Administration",
                        "System Assembly",
                        "Network Configuration"
                    ],
                    quote: <BsQuote />,
                    pointOfView: "Understanding hardware is the foundation of all computing knowledge."
            },
            {
                img: Ajit,
                slug: "ajit-details",
                name: "Ajit Gaire",
                title: "Hardware & Networking Specialist",
                icon: <MdOutlineBusinessCenter />,
                scope: "Infrastructure",
                experience: "2+ Years Experience",
                para: "Microsoft Office specialist with expertise in advanced Excel, PowerPoint, and office automation. Focuses on practical skills for workplace productivity.",
                st1: "System Assembly ",
                st2: "Network Troubleshooting",
                st3: "+1",
                qualification:[
                        "BCA",
                        "Certified IT Trainer",
                        "MCA"
                    ],
                    specializations:[
                        "System Assembly",
                        "Network Troubleshooting",
                        "Hardware Troubleshooting"
                    ],
                    quote: <BsQuote />,
                    pointOfView: "Hardware is the soul of the machine, networking is its voice."
            },
            {
                img: Pratik,
                slug: "pratik-details",
                name: "Pratik Gurung",
                title: "Hardware & Networking Specialist",
                icon: <MdOutlineBusinessCenter />,
                scope: "Web Technologies",
                experience: "2+ Years Experience",
                para: "Full-stack developer turned educator with hands on experience in modern web technologies. Passionate about teaching React, Node.js, and datebase management.",
                st1: "ReactNext.js",
                st2: "MySQL",
                st3: "PHP",
                st4: "+1",
                qualification:[
                        "BCA",
                        "Certified IT Trainer",
                        "MCA"
                    ],
                    specializations:[
                        "ReactNext.js",
                        "MySQL",
                        "PHP",
                        "Laravel"
                    ],
                    quote: <BsQuote />,
                    pointOfView: "Code is poetry, and I love teaching students to write their own verses."
            },
            {
                img: Saroj,
                slug: "saroj-details",
                name: "Saroj Rai",
                title: "UI/UX Trainer",
                icon: <MdOutlineBusinessCenter />,
                scope: "Design",
                experience: "4+ Years Experience",
                para: "Creative designer specializing in user interface and user experience design. Helps students master design thinking, wireframing, and prototyping tools.",
                st1: "Figma",
                st2: "Wireframing",
                st3: "Prototyping",
                st4: "+1",
                qualification:[
                        "BSc.CSIT",
                        "Certified IT Trainer",
                    ],
                    specializations:[
                        "Figma",
                        "Wireframing",
                        "Prototyping",
                        "Interactive Design"
                    ],
                    quote: <BsQuote />,
                    pointOfView: "Good design is invisible: great design is unforgettable."
            },


        ]

    ]