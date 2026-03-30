import React from 'react'

import { BtnPrimary } from './BtnPrimary';
import { FaArrowRightLong } from "react-icons/fa6";
import { Link } from 'react-router';
// import { courseData } from '../utils/course';
import { courseData } from '../utils/course';

export const CourseCom = () => {

    return (
        <>
            <section>
                <div className='py-10 px-20'>
                    <div className='flex flex-col text-center'>
                        <h1 className='text-4xl font-semibold mb-5'>Our Courses</h1>
                        <p className='w-[600px] m-auto text-gray-700 text-lg font-bold'>Choose from our comprehensive range of courses designed to boost your tech skills</p>
                    </div>
                    <div className='grid grid-cols-4 gap-5 py-10'>
                        {
                            courseData.map((item, index) => (
                                <section key={index} className='translate-y-0 hover:-translate-y-4 shadow-xl border border-gray-100 transition-all duration-1000 ease-in-out rounded-2xl p-3'>
                                    <div>
                                        <span style={{ background: item.bg }} className='flex justify-center items-center text-white text-5xl w-[50px] h-[50px] rounded-xl p-1.5'>{item.img}</span>
                                        <p className='text-amber-500 text-lg font-semibold mt-3'>{item.title}</p>
                                        <p className='text-sm font-semibold text-gray-600'>{item.heading}</p>
                                    </div>
                                    <div className='flex justify-between mt-5 text-sm'>
                                        <p className='text-gray-600 font-semibold'>{item.month}</p>
                                        <div className='flex gap-2'>
                                            <Link to={`/course/details/${item.slug}`}>
                                                <BtnPrimary label={item.detail} icon1={<FaArrowRightLong />} />
                                            </Link>
                                            {/* <p className='font-semibold'></p>
                            <img className='w-2.5' src={item.<BiRightArrow/>} alt="" />
                            */}
                                        </div>
                                    </div>
                                </section>
                            ))
                        }

                    </div>
                </div>
            </section>

        </>
    )
}
