// import React from 'react'
import { Link, useParams } from 'react-router'
import { aboutTeam } from '../utils/TeamsDetailsOfCSE';
import { TeamMembersecondCom } from './TeamMembersecondCom';
import { SideBarTeamDetails } from './SideBarTeamDetails';
import { FaArrowLeft } from "react-icons/fa6";
import { Suggested } from './Suggested';
export const DetailsOfTeam = () => {

    // console.log(aboutTeam)
    const { slug } = useParams();
    // console.log(slug)
    const allObjs = aboutTeam.flat();
    // console.log(allObjs)
    const data = allObjs.find((obj) => obj.slug == slug)
    // const data = aboutTeam.find(item => item.find(obj => obj.slug === slug))
    // console.log(data)
    // console.log(typeof (data))

    //1. filter remaining instructor.
    const remainingMembers = allObjs.filter(obs => obs.slug !== slug);
    console.log(remainingMembers);

    const SuggestedMembers = Suggested(remainingMembers).slice(0, 5);
    console.log(SuggestedMembers)



    return (
        <>
            <section className='px-20 py-10'>
                <Link className='flex items-center gap-2 mb-10 font-semibold' to="/about/team-member">
                    <span><FaArrowLeft /></span>
                    <h1>Back to Team</h1>
                </Link>
                <div className=''>
                    <div>
                    </div>
                    <div className='grid grid-cols-4 gap-10'>
                        <div className='col-span-3 border-2 border-gray-300 rounded-2xl '>
                            <div className='flex bg-gray-300 rounded-t-2xl gap-5 px-5 py-3'>
                                <div className='w-[150px]'>
                                    <img className='w-full h-full rounded-xl object-cover' src={data?.img} alt="" />
                                </div>
                                <div className=''>
                                    <div className='text-sm text-white rounded-xl px-2 py-1 inline-block bg-orange-600'>
                                        <h1>{data?.scope}</h1>
                                    </div>
                                    <div className=''>
                                        <h1 className='text-xl font-bold'>{data?.name}</h1>
                                        <h1 className='text-blue-900'>{data?.title}</h1>
                                    </div>
                                    <div className='flex gap-3 items-center py-2'>
                                        <span className='text-2xl text-gray-700'>{data?.icon}</span>
                                        <h1 className='text-gray-700 text-sm font-medium'>{data?.experience}</h1>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className='px-5 py-5 text-base/5 text-gray-700 font-medium'>
                                    <p className=''>{data?.para}</p>
                                </div>
                                <div className='bg-gray-300 h-0.5 w-full'></div>
                                <div className='grid grid-cols-2 px-5 py-5'>
                                    <div>
                                        <div className='flex gap-2 items-center font-bold text-xl'>
                                            <span className='text-blue-950 text-2xl'>{data?.iconGraduation}</span>
                                            <h1 className=''>Qualification</h1>
                                        </div>
                                        <div className='flex flex-col px-5'>
                                            {data.qualification.map((item, index) => (
                                                <li className='rounded-xl' key={index}>{item}</li>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <div className='flex gap-2 items-center font-bold text-xl'>
                                            <span className='text-blue-950 text-2xl'>{data?.iconGraduation}</span>
                                            <h1 className=''>Specification</h1>
                                        </div>
                                        <div className='flex flex-wrap gap-3 px-5 py-2'>
                                            {data.specializations.map((item, index) => (
                                                <h1 className='rounded-xl bg-gray-300 px-2' key={index}>{item}</h1>
                                            ))}
                                        </div>
                                    </div>

                                </div>
                                <div className='bg-gray-300 h-0.5 w-full'></div>
                                <div className='flex items-center px-5 py-5'>
                                    <span className='text-5xl'>{data?.quote}</span>
                                    <h1 className='text-gray-700 font-semibold italic'>"{data?.pointOfView}"</h1>
                                </div>
                            </div>
                        </div>

                        {/* Side-Bar */}
                        <div className=''>
                            <div className='font-bold text-2xl mb-3'>
                                <h1>Others Team Members</h1>
                            </div>
                            <div className='grid grid-rows-4'>
                                {
                                    SuggestedMembers.map((item, index) => (
                                        <div className='' key={index}>
                                            <Link to={`/about/team-member/${item.slug}`} className='flex border border-gray-200 rounded-xl gap-3 px-5 py-3'>
                                                <div className='w-[50px]'>
                                                    <img className='w-full h-full rounded-xl object-cover' src={item?.img} alt="" />
                                                </div>
                                                <div className=''>

                                                    <div className='text-[10px]'>
                                                        <h1 className='text-sm font-medium'>{item?.name}</h1>
                                                        <h1 className='text-blue-900'>{item?.title}</h1>
                                                    </div>

                                                    <div className='text-[8px] text-white rounded-xl px-1 inline-block bg-orange-600'>
                                                        <h1>{item?.scope}</h1>
                                                    </div>
                                                </div>
                                            </Link>
                                        </div>

                                    ))
                                }

                            </div>

                        </div>
                    </div>
                </div>


            </section>
        </>
    )
}
