import React from 'react'
import { Link } from 'react-router'
import { IoArrowBackOutline } from "react-icons/io5";
import { LuUsers } from "react-icons/lu";

export const TeamMemberfirstCom = () => {
    const dataSemiCard= [
        {
            number:"8+",
            para:"Expert Instructor"
        },
        {
            number:"100%",
            para:"Certified Professionals"
        },
        {
            number:"5+",
            para:"Departments"
        },
        {
            number:"7+",
            para:"Avg. Years Exp."
        }
    ]

    
  return (
    <>
         <section className='py-5 lg:px-20 px-5'>
        <div>
            <Link className='flex gap-2 items-center font-semibold ' to="/about">
            <span><IoArrowBackOutline /></span>
            <h1>Back to About Us</h1>
            </Link>
        </div>
        <div className='m-auto w-[180px] font-semibold rounded-lg p-1 flex justify-center items-center gap-2 bg-gray-200 text-blue-900'>
            <span><LuUsers /></span>
            <h1>Meet The Experts</h1>
        </div>
        <div className='text-center py-5'>
            <h1 className='text-4xl font-bold text-blue-950'>Our Amazing Team</h1>
            <p className='text-xl font-semibold text-gray-700 px-40 mt-5'>Dedicated professionals committed to shaping the future of technology education. Our team brings toether years of industry experience and a passion for teaching.</p>
        </div>
        <div className='grid grid-cols-4 gap-20 px-40 py-10'>
            {
                dataSemiCard.map((item,index)=>(
                    <div key={index} className='border border-gray-300 text-center rounded-2xl py-3'>
                <h1 className='text-2xl text-blue-900 font-bold'>{item.number}</h1>
                <p className='text-gray-700 text-sm font-semibold'>{item.para}</p>
            </div>
                ))
            }
        </div>
    </section>
    
    </>
  )
}
