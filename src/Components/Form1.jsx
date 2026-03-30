import React from 'react'
import { FaArrowLeft } from 'react-icons/fa'
import { PiGraduationCap } from "react-icons/pi";

import { Link } from "react-router"


export const Form1 = () => {
  return (
    <>
    <section className=''>
                <div className='bg-[linear-gradient(to_top,rgba(255,255,255,0.8),rgba(255,255,255,0.8)),url(./assets/bg-about-classroom.jpg)] w-full h-[500px] relative rounded-2xl'>
                    <div className='text-gray-700 font-semibold py-10 px-10 hover:cursor-pointer'>
                        <Link to='/' className='flex items-center gap-2 '>
                            <span><FaArrowLeft /></span>
                            <h1>Back</h1>
                        </Link>
                    </div>
                    <div className='flex flex-col py-20 justify-center items-center text-blue-950 px-96'>
                        <span className='text-5xl text-white bg-blue-950 rounded-full p-2'><PiGraduationCap /></span>
                        <h1 className='text-4xl font-bold py-3'>Student Enrollment Form</h1>
                        <p className='text-xl font-medium text-center'>Begin your journey towards a successful IT career. Fill in the details below to enroll in our professional courses.</p>
                    </div>
                </div>
            </section>
            </>
  )
}
