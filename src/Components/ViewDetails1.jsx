import React from 'react'
import { PiBookOpen } from "react-icons/pi";
import { FiTarget } from "react-icons/fi";
import { CgAwards } from "react-icons/cg";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { MdOutlineLaptopWindows } from "react-icons/md";




export const ViewDetails1 = ({course,achivement,aboutThisCoursePara,syallabus,discountCard,goals,infos}) => {
    
    return (
        <>
            <section>
                <div className='grid grid-cols-3 gap-1 py-15 px-20'>
                    <div className='col-span-2 pr-10'>
                        <div className=''>
                            <div className='flex gap-2 mb-5 text-2xl font-bold items-center'>
                            <span><PiBookOpen /></span>
                            <h1>About This Course</h1>
                        </div>
                        <div className='text-gray-500 font-medium text-base '>
                            <p>{aboutThisCoursePara}</p>
                        </div>
                        </div>

                        {/* Course Syllabus */}
                        <div className='mt-10'>
                            <div className='flex gap-2 text-2xl font-bold items-center mb-5'>
                                <span className='text-blue-950'><FiTarget /></span>
                                <h1>Course Syllabus</h1>
                            </div>
                            <div>
                                <ul className='grid grid-cols-2 gap-5'>
                                    {syallabus.map((item,index)=>(
                                        <li key={index} className='flex items-center px-2 py-3 text-base font-bold rounded-xl gap-2 border border-gray-300 translate-y-0 hover:-translate-y-2 hover:shadow-lg transition-all duration-500 ease-in'>
                                            <h1 className='bg-blue-900 text-center text-white rounded-full size-6'>{index+1}</h1>
                                            <h1>{item}</h1>
                                        </li>
                                    ))}
                                    
                                </ul>
                            </div>
                        </div>
                         {/* What you'll Achive part */}
                            <div className='mt-10'>
                                <div className='text-2xl mb-5 font-bold flex gap-3 items-center'>
                                    <span><CgAwards /></span>
                                    <h1>What You'll Achieve</h1>
                                </div>
                                <div >
                                <ul className='grid grid-cols-2 gap-5'>
                                    {
                                        achivement.map((item,index)=>(
                                            <li className='flex items-center px-2 py-3 text-base font-bold rounded-xl gap-2 bg-gray-100 translate-y-0 hover:-translate-y-2 hover:shadow-lg transition-all duration-500 ease-in'>
                                        <span><IoMdCheckmarkCircleOutline /></span>
                                        <h1>{item}</h1>
                                    </li>
                                        ))
                                    }
                                    
                                </ul>
                                
                            </div>
                        </div>

                    </div>

                    {/* left Card */}
                    <div className=''>
                        <div className='border-2 border-gray-300 py-5 px-10 rounded-2xl relative'>
                           <div className='text-center'>
                                <div className='pt-5'>
                                <h1 className='text-base font-medium text-gray-600'>{discountCard?.heading??""}</h1>
                                <h1 className='mb-3'><span className='text-2xl font-bold'>{discountCard?.discountPrice??""}</span> <span className='text-base font-medium line-through text-gray-600'>{discountCard?.originalPrice??""}</span></h1>
                                <button className='border border-gray-300 bg-green-200 text-green-500 py-0.5 rounded-lg px-1'>{discountCard?.savingPercent??""}</button>
                                </div>
                                <div className='bg-gray-300 h-0.5 mt-5'></div>
                           </div>
                           <div className='flex justify-between bg-gray-200 mt-5 py-2 px-2 rounded-xl'>
                            <h1 className='text-gray-600 font-medium'>{course.duration}</h1>
                            <h1 className='text-2x font-bold'>{course.month}</h1>
                           </div>
                           <div className='mt-5'>
                            <ul className='flex flex-col'>
                                    {
                                        goals.map((item,index)=>(
                                            <li key={index} className='flex items-center px-2 py-2 text-sm text-gray-600 font-bold rounded-xl gap-2 translate-y-0 hover:-translate-y-2 hover:shadow-lg transition-all duration-500 ease-in'>
                                        <span className='text-blue-950'><IoMdCheckmarkCircleOutline /></span>
                                        <h1>{item}</h1>
                                    </li>
                                        ))
                                    }
                                    
                                </ul>

                           </div>
                           <div className='mt-5'>
                            <button className='bg-blue-900 text-center text-gray-300 font-bold w-full py-2 rounded-2xl'>Enroll Now</button>
                           </div>
                           {/* for top gradient-color border */}
                           <div className='bg-linear-65 from-blue-950 to-orange-700 absolute -top-1 left-0 rounded-t-2xl z-10 h-3.5 w-full'></div>
                        </div>
                        <div className='border-2 border-gray-300 py-5 px-10 rounded-2xl mt-5'>
                            <div className='flex gap-3 text-base mb-5 items-center font-medium'>
                                <span><MdOutlineLaptopWindows /></span>
                                <h1>Quick Info</h1>
                            </div>
                            <div>
                                <ul className='flex flex-col gap-2'>
                                    {infos.map((item,index)=>(
                                        <li className='flex justify-between text-sm'>
                                            <h1 className='font-medium text-gray-600'>{item.key}</h1>
                                            <h1 className='text-blue-950 font-semibold'>{item.value}</h1>
                                        </li>
                                    ))}
                                    
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}
