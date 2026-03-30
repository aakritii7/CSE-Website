// import React from 'react'
// import laxmiSirImage from '../assets/Laxmi Prasad Aryal.jpg';
// import SankalpaSirImage from '../assets/Sankalpa Prasai (2).jpg';
// import ManagerImage from '../assets/Managar.jpg';
// import Bibek from '../assets/Bibek Shrestha.jpg';
// import Resham from '../assets/Resam Sharma.jpg';
// import Sujit from '../assets/Sujit Kafle.jpg';
// import Bishwash from '../assets/Biswash Chaudhary.jpg';
// import Anish from '../assets/Anish Basnet.jpg';
// import Ajit from '../assets/Ajit Gaire.png';
// import Pratik from '../assets/Pratik Gurung.png';
// import Saroj from '../assets/Saroj Rai.JPG';

import { aboutTeam } from "../utils/TeamsDetailsOfCSE";


// import { MdOutlineBusinessCenter } from "react-icons/md";
import { Link } from 'react-router';

export const TeamMembersecondCom = () => {
    // console.log(aboutTeam)

    // const aboutTeam = [
    //     [
    //         {
    //             img: ManagerImage,
    //             slug:"shankar-details",
    //             name: "Shankar Bhattarai",
    //             title: "Manager",
    //             icon: <MdOutlineBusinessCenter />,
    //             scope: "Management",
    //             experience: "18+ Years Experience",
    //             para: "Oversees daily operations and ensures smooth functioning of all departments. He brings strong...",
    //             st1: "Operation Management",
    //             st2: "Team Leadership",
    //             st3: "+2"

    //         },

    //         {
    //             img: SankalpaSirImage,
    //             slug: "sankalpa-prasai",
    //             name: "Sankalpa Prasai",
    //             title: "Hardware & Networking Lead",
    //             icon: <MdOutlineBusinessCenter />,
    //             scope: "Infrastructure",
    //             experience: "9+ Years Experience",
    //             para: "Expert in computer hardware and network infrastructor. He leads our hardware lab and ne...",
    //             st1: "Network Administration",
    //             st2: "Hardware Troubleshooting",
    //             st3: "+2"
    //         }
    //     ],
    //     [
    //         {
    //             leaderShip: {
    //                 slug: "laxmi-details",
    //                 heading: "LeaderShip",
    //                 title: "Director & Founder",
    //                 img: laxmiSirImage,
    //                 name: "Laxmi Prasad Aryal",
    //                 icon: <MdOutlineBusinessCenter />,
    //                 experience: "22+ Years Experience",
    //                 para: "A visionary leader with over 15 years of experience in IT education. Founded the Center...",
    //                 st1: "Strategic Planning",
    //                 st2: "IT Education",
    //                 st3: "+1"
    //             }

    //         }
    //     ],
    //     [
    //         {
    //             img: Bibek,
    //             slug:"bibek-details",
    //             name: "Bibek Shrestha",
    //             title: "Senior Accounting Instructor",
    //             icon: <MdOutlineBusinessCenter />,
    //             scope: "Business Studies",
    //             experience: "9+ Years Experience",
    //             para: "Experienced accounting professional with expertise in financial management...",
    //             st1: "Financial Accounting",
    //             st2: "Tally ERP",
    //             st3: "Tax Management",
    //             st4: "+1"
    //         },
    //         {
    //             img: Resham,
    //             slug: "resham-details",
    //             name: "Resham Sharma",
    //             title: "Creative Media Trainer",
    //             icon: <MdOutlineBusinessCenter />,
    //             scope: "Design & Media",
    //             experience: "15+ Years Experience",
    //             para: "Creative professional specializing in graphics design and video editing, Bri...",
    //             st1: "Adobe Photoshop",
    //             st2: "Premiere Pro",
    //             st3: "InDesign",
    //             st4: "+1"
    //         },
    //         {
    //             img: Sujit,
    //             slug: "sujit-details",
    //             name: "Sujit Kafle",
    //             title: "Office Managemnet Trainer",
    //             icon: <MdOutlineBusinessCenter />,
    //             scope: "Office Automation",
    //             experience: "8+ Years Experience",
    //             para: "Microsoft Office specialist with expertise in advanced Excel, PowerPo...",
    //             st1: "MS Excel Advanced",
    //             st2: "PowerPoint",
    //             st3: "Office Automation",
    //             st4: "+1"
    //         },
    //         {
    //             img: Bishwash,
    //             slug: "bishwash-details",
    //             name: "Biswash Chaudhary",
    //             title: "Business Accounting Trainer",
    //             icon: <MdOutlineBusinessCenter />,
    //             scope: "Business Studies",
    //             experience: "12+ Years Experience",
    //             para: "Skilled accounting trainer with deep knowledge of Tally and business acco...",
    //             st1: "Business Accounting",
    //             st2: "GST Filling",
    //             st3: "Tally ERP",
    //             st4: "+1"
    //         },
    //         {
    //             img: Anish,
    //             slug: "anish-details",
    //             name: "Anish Basnet",
    //             title: "Hardware & Networking Specialist",
    //             icon: <MdOutlineBusinessCenter />,
    //             scope: "Infrastructure",
    //             experience: "3+ Years Experience",
    //             para: "Expert in computer hardware, networking and system administration...",
    //             st1: "Hardware Troubleshooting",
    //             st2: "Network Administration",
    //             st3: "+2"
    //         },
    //         {
    //             img: Ajit,
    //             slug: "ajit-details",
    //             name: "Ajit Gaire",
    //             title: "Hardware & Networking Specialist",
    //             icon: <MdOutlineBusinessCenter />,
    //             scope: "Infrastructure",
    //             experience: "2+ Years Experience",
    //             para: "Professional skilled in computer hardware assembly, disassembly and...",
    //             st1: "System Assembly ",
    //             st2: "Network Troubleshooting",
    //             st3: "+1"
    //         },
    //         {
    //             img: Pratik,
    //             slug: "pratik-details",
    //             name: "Full-Stack Trainer",
    //             title: "Hardware & Networking Specialist",
    //             icon: <MdOutlineBusinessCenter />,
    //             scope: "Web Technologies",
    //             experience: "2+ Years Experience",
    //             para: "Full-stack developer turned educator with hands on experience in modern...",
    //             st1: "ReactNext.js",
    //             st2: "MySQL",
    //             st3: "PHP",
    //             st4: "+1",
    //         },
    //         {
    //             img: Saroj,
    //             slug: "saroj-details",
    //             name: "Saroj Rai",
    //             title: "UI/UX Trainer",
    //             icon: <MdOutlineBusinessCenter />,
    //             scope: "Design",
    //             experience: "4+ Years Experience",
    //             para: "Creative designer specializing in user interface and user experience design...",
    //             st1: "Figma",
    //             st2: "Wireframing",
    //             st3: "Prototyping",
    //             st4: "+1"
    //         },


    //     ]

    // ]
    return (
        <>
            <section className=''>
                {
                    aboutTeam[1].map((item, index) => (
                        <Link to={`/about/team-member/${item?.slug}`} key={index} className=''>
                            <div className='mb-10'>
                                <div className='m-auto text-center my-5 bg-red-200 w-[100px] rounded-xl text-sm text-red-500'>
                                    <h1>{item?.heading}</h1>
                                </div>
                                <div className=''>
                                    <h1 className='text-center text-3xl font-bold'>{item?.title}</h1>
                                </div>
                            </div>
                            <div>
                                <div className='m-auto w-[350px] border-2 border-gray-300 rounded-2xl '>
                                    <div className='relative '>
                                        <img className='h-full w-full opacity-100 rounded-t-2xl object-cover z-10 bg-white/50 bg-opacity-50' src={item?.img} alt="" />
                                        <div className='absolute right-5 top-5 text-sm text-white rounded-xl px-2 py-1 bg-orange-600'>
                                            <h1>{item?.scope}</h1>
                                        </div>
                                        <div className='absolute left-0 bottom-0 z-10 w-full bg-gradient-to-t from-white/80 via-white/50 px-5 pt-20 pb-3 to-transparent'>
                                            <h1 className='text-xl font-bold'>{item?.name}</h1>
                                            <h1 className='text-blue-900'>{item?.title}</h1>
                                        </div>
                                    </div>
                                    <div className='flex gap-3 items-center px-5 py-2'>
                                        <span className='text-2xl text-gray-700'>{item?.icon}</span>
                                        <h1 className='text-gray-700 text-sm font-medium'>{item?.experience}</h1>
                                    </div>
                                    <div className='px-5 text-sm/5 text-gray-700 font-medium'>
                                        <p className="line-clamp-2">{item?.para}</p>
                                    </div>
                                    <div className='flex flex-wrap gap-3 px-5 py-5'>
                                        <h1 className='bg-blue-200 py-1 px-2 rounded-xl'>{item?.st1}</h1>
                                        <h1 className='bg-blue-200 py-1 px-2 rounded-xl'>{item?.st2}</h1>
                                        <h1 className='bg-blue-200 py-1 px-2 rounded-xl'>{item?.st3}</h1>
                                    </div>
                                </div>
                            </div>
                        </Link>

                    ))
                }
            </section>
            <section>
                <div className='mb-10'>
                    <div className='m-auto text-center my-5 bg-red-200 w-[140px] rounded-xl text-sm text-red-500'>
                        <h1>Department Heads</h1>
                    </div>
                    <div className=''>
                        <h1 className='text-center text-3xl font-bold'>Managers & Leads</h1>
                    </div>
                </div>
                <div className='grid grid-cols-2 px-96'>
                    {
                        aboutTeam[0].map((item, index) => (
                            <Link to={`/about/team-member/${item.slug}`} key={index} className='m-auto w-[300px] border-2 border-gray-300 rounded-2xl '>
                                <div className='relative '>
                                    <img className='h-full w-full opacity-100 rounded-t-2xl object-cover z-10 bg-white/50 bg-opacity-50' src={item.img} alt="" />
                                    <div className='absolute right-5 top-5 text-sm text-white rounded-xl px-2 py-1 bg-orange-600'>
                                        <h1>{item.scope}</h1>
                                    </div>
                                    <div className='absolute left-0 bottom-0 z-10 w-full bg-gradient-to-t from-white/80 via-white/50 px-5 pt-20 pb-3 to-transparent'>
                                        <h1 className='text-xl font-bold'>{item.name}</h1>
                                        <h1 className='text-blue-900'>{item.title}</h1>
                                    </div>
                                </div>
                                <div className='flex gap-3 items-center px-5 py-2'>
                                    <span className='text-2xl text-gray-700'>{item.icon}</span>
                                    <h1 className='text-gray-700 text-sm font-medium'>{item.experience}</h1>
                                </div>
                                <div className='px-5 text-sm/5 text-gray-700 font-medium'>
                                    <p className="line-clamp-2">{item.para}</p>
                                </div>
                                <div className='flex flex-wrap gap-3 px-5 py-5 text-sm'>
                                    <h1 className='bg-blue-200 py-1 px-2 rounded-xl'>{item.st1}</h1>
                                    <h1 className='bg-blue-200 py-1 px-2 rounded-xl'>{item.st2}</h1>
                                    <h1 className='bg-blue-200 py-1 px-2 rounded-xl'>{item.st3}</h1>
                                </div>
                            </Link>
                        ))
                    }
                </div>
            </section>

            <section className='mt-20'>
                <div className='mb-10'>
                    <div className='m-auto text-center my-5 bg-green-200 w-[140px] rounded-xl text-sm text-green-500'>
                        <h1>Expert Faculty</h1>
                    </div>
                    <div className=''>
                        <h1 className='text-center text-3xl font-bold'>Our Instructors</h1>
                    </div>
                </div>
                <div className='grid grid-cols-4 px-20 gap-10 py-10'>
                    {
                        aboutTeam[2].map((item, index) => (
                            <Link to={`/about/team-member/${item.slug}`} key={index} className='m-auto border-2 border-gray-300 rounded-2xl '>
                                <div className='relative '>
                                    <img className='h-full w-full opacity-100 rounded-t-2xl object-cover z-10 bg-white/50 bg-opacity-50' src={item.img} alt="" />
                                    <div className='absolute right-5 top-5 text-sm text-white rounded-xl px-2 py-1 bg-orange-600'>
                                        <h1>{item.scope}</h1>
                                    </div>
                                    <div className='absolute left-0 bottom-0 z-10 w-full bg-gradient-to-t from-white/80 via-white/50 px-5 pt-20 pb-3 to-transparent'>
                                        <h1 className='text-xl font-bold'>{item.name}</h1>
                                        <h1 className='text-blue-900'>{item.title}</h1>
                                    </div>
                                </div>
                                <div className='h-[200px]'>
                                    <div className='flex gap-3 items-center px-5 py-2'>
                                        <span className='text-2xl text-gray-700'>{item.icon}</span>
                                        <h1 className='text-gray-700 text-sm font-medium'>{item.experience}</h1>
                                    </div>
                                    <div className='px-5 text-sm/5 text-gray-700 font-medium'>
                                        <p className="line-clamp-2">{item.para}</p>
                                    </div>
                                    <div className='flex flex-wrap gap-3 px-5 py-5 text-sm'>
                                        <h1 className='bg-blue-200 py-1 px-2 rounded-xl'>{item.st1}</h1>
                                        <h1 className='bg-blue-200 py-1 px-2 rounded-xl'>{item.st2}</h1>
                                        <h1 className='bg-blue-200 py-1 px-2 rounded-xl'>{item.st3}</h1>
                                        {item.st4 ?
                                            <h1 className='bg-blue-200 py-1 px-2 rounded-xl'>{item.st4}</h1>
                                            :
                                            null
                                        }

                                    </div>
                                </div>
                            </Link>
                        ))
                    }
                </div>
            </section>
        </>
    )
}
