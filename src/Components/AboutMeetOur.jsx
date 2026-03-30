import React from 'react'

import aboutTeam from '../assets/about-team.jpg';
import { BtnSecondary } from './BtnSecondary';
import { FaArrowRightLong } from "react-icons/fa6";
import { Link } from 'react-router';


export const AboutMeetOur = () => {
  return (
    <>
    <section className=''>
        <div className='grid grid-cols-2 py-15 px-20 gap-15 text-gray-500'>
            <div>
                <div>
                    <h1 className='text-3xl font-bold mb-5 text-black'>Meet Our Expert Team</h1>
                    <p className='text-gray-500 text-sm font-bold'>
                        Our dedicated team of industry professionals and experienced educators brings years
                        of real world expertise to the classroom. They sre passionated about mentoring the next
                        generation of tech talent and ensuring every student receives personalized attention.
                    </p>
                </div>
                <div className='grid grid-cols-2 gap-10 mt-5 font-bold text-sm'>
                    <div className='bg-gray-200 rounded-xl px-5 py-5'>
                        <h1 className='text-black text-xl'>15+ </h1>
                        <h1>Expert Instructor</h1>
                    </div>
                    <div className='bg-gray-200 rounded-xl px-5 py-5'>
                        <h1 className='text-black text-xl'>100% </h1>
                        <h1>Industry Certified</h1>
                    </div>
                </div>
                <div className='mt-5 text-gray-700 '>
                    <Link to="team-member">
                    <BtnSecondary label="Know our Team" icon1={<FaArrowRightLong />}/>
                    </Link>
                    
                </div>
            </div>
            <div className='shadow-2xl'>
                <img className='rounded-2xl' src={aboutTeam} alt="" />
            </div>

        </div>
    </section>

    </>
  )
}
