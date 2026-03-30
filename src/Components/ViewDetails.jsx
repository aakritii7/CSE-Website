import React from 'react'
import { Link, useParams } from 'react-router'
import { FaArrowLeft } from "react-icons/fa6";
import { RiComputerLine } from "react-icons/ri";
import { FaRegClock } from "react-icons/fa";
import { LuUsersRound } from "react-icons/lu";
import { CgAwards } from "react-icons/cg";

import arrowIcon from '../assets/arrow.svg';
import computerIcon from '../assets/computer.svg';
import htmlIcon from '../assets/html.svg';
import paintIcon from '../assets/paint-board.svg';
import networkIcon from '../assets/network.svg';
import bussinessIcon from '../assets/business-center-outline.svg';
import curlyIcon from '../assets/curly-brackets-remix.svg';
import calculatorIcon from '../assets/calculator.svg';
import videoIcon from '../assets/video.svg';


export const ViewDetails = ({course}) => {
  
  return (
    <>
      <div className='bg-[linear-gradient(to_top,rgba(255,255,255,1),rgba(255,255,255,0.2)),url(./assets/ProgramCode.jpg)] w-full h-[400px] relative'>
        <div className='absolute bottom-0 py-15 px-20'>
          <div className='mb-5'>
            <Link to="/course" className='flex gap-3 items-center font-semibold'>
              <span><FaArrowLeft /></span>
              <h1>Back to Courses</h1>
            </Link>
          </div>
                <div>
                  <div className='flex items-center gap-3 text-4xl mb-5'>
                    <span className='flex justify-center items-center bg-gray-400 text-5xl w-[50px] h-[50px] rounded-xl p-1'>{course?.img??""}</span>
                    {/* <img className='w-[45px] rounded-xl p-3 ' src={course?.img??""} alt="" /> */}
                    <h1 className='font-bold'>{course?.title??""}</h1>
                  </div>
                  <div className='flex gap-3 items-center text-gray-600 font-bold'>
                    <div className='flex items-center gap-2 bg-white px-2 py-1 rounded-lg'>
                      <span><FaRegClock /></span>
                      <h1>{course?.month??""}</h1>
                    </div>
                    <div className='flex items-center gap-2 bg-white px-2 py-1 rounded-lg'>
                      <span><LuUsersRound /></span>
                      <h1>{course?.student??""}</h1>
                    </div>
                    <div className='flex items-center gap-2 bg-blue-900 text-white px-2 py-1 rounded-lg'>
                      <span><CgAwards /></span>
                      <h1>{course?.level??""}</h1>
                    </div>

                  </div>
                </div>
        </div>

      </div>


    </>
  )
}
