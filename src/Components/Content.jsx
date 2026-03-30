import React from 'react'

import bg from '../assets/background.jpg'
import { FaGraduationCap } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { BtnPrimary } from './BtnPrimary';
import { BtnSecondary } from './BtnSecondary';

export const Content = () => {
    return (
        <>
            <section className=''>
                <div className='relative text-white'>
                    <img className='w-full h-[700px] object-cover' src={bg} alt="" />
                    <div className='absolute top-0 left-0 bottom-0 right-0 flex flex-col justify-center items-center bg-gradient-to-r from-blue-500/50 to-black/70 z-20'>
                        <div className='text-center py-10 px-10'>
                            <div>
                                <h1 className='text-5xl font-bold'>Transform Your</h1>
                                <h1 className='text-5xl font-bold mb-8'>Future with <span className='text-amber-600'>Tech Education</span></h1>
                                <p className='text-lg font-medium'>Learn cutting-edge computer with skills and get the latest tech products all in one palce.</p>
                                <p className='text-lg font-medium'>Quality Education meets quality technology</p>
                            </div>
                        </div>
                        <div className='flex gap-5 py-5 px-5'>
                            {/* <button className='flex items-center gap-2 hover:bg-amber-600  border border-white hover:border-amber-600 transition-all duration-1000 ease-in-out rounded-lg px-3 py-1'>
                        <span><FaGraduationCap /></span>
                        <h1>Explore Courses</h1>
                    </button> */}
                            <BtnPrimary label="Explore Courses" icon={<FaGraduationCap />} />
                            <BtnSecondary label="Get Components" icon={<IoCartOutline />} />
                            {/* <button className='flex items-center gap-2 bg-amber-600 border border-amber-600 hover:border-white   hover:bg-transparent transition-all duration-1000 ease-in-out rounded-lg px-3 py-1'>
                        <span><IoCartOutline /></span>
                        <h1>Get Components</h1>
                    </button> */}
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}
