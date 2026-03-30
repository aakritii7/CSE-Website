import React, { useState } from 'react'
import { FiPhone } from "react-icons/fi";
import { IoMailOutline } from "react-icons/io5";
import { GrLocation } from "react-icons/gr";
import { FiFacebook } from "react-icons/fi";
import { FiLinkedin } from "react-icons/fi";
import { FiTwitter } from "react-icons/fi";
import { FaRegCopyright } from "react-icons/fa6";
import { ContactModal } from './ContactModal'






import logo from '../assets/CSE logo.png';
import { BtnSecondary } from './BtnSecondary';
import { Link } from 'react-router';
export const FooterCom = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)

  function handleModalToggle() {
    setIsModalOpen(false)
  }

  return (
    <>
      <hr className='text-gray-300' />
      <section className='py-10'>
        <div className='bg-[linear-gradient(to_right,rgba(0,0,0,0.9),rgba(0,0,0,0.5)),url("./assets/bg1.jpg")] w-full h-[200px] flex flex-col justify-center items-center bg-no-repeat bg-cover bg-center relative py-40'>
          {/* <img className='w-full h-[100px]' src={bg1} alt="" /> */}
          <div className='text-white flex flex-col justify-center items-center '>
            <h1 className='text-3xl font-bold mb-2'>Ready to Start Your Journey?</h1>
            <p className='text-lg font-semibold'>Join hundreds of students who have transformed their careers with us</p>
            <div className='mt-3'>
              <BtnSecondary label='Contact Us Today' onClick={() => setIsModalOpen(true)} />
            </div>
          </div>
        </div>
      </section>
      {isModalOpen && <ContactModal handleModalToggle={handleModalToggle} />
      }

      {/* Footer Part */}

      <section className='py-10 bg-gray-100'>
        <div className='grid grid-cols-4 gap-5 py-10 px-20 text-gray-500'>
          <div>
            <img className='w-[50px]' src={logo} alt="" />
            <p className='text-sm mt-2 pr-10'>Empowering students with quality tech education and products since 2020.</p>
            <h1 className='h-0.5 bg-gray-500 w-[150px] mt-2'></h1>
          </div>
          <div>
            <h1 className='text-lg text-black font-bold'>Quicks Links</h1>
            <ul className='flex flex-col gap-3 font-semibold mt-3'>
              <li className='hover:border-b-2 hover:border-black border-b-2 w-1/6 border-b-white transition-all duration-500 ease-in'>
                <Link to='/' className=''>
                  <h1 className=''>Home</h1>
                </Link>
              </li>
              <li className='hover:border-b-2 hover:border-black border-b-2 w-1/6 border-b-white transition-all duration-500 ease-in'>
                <Link to='/about' className=''>
                  <h1 className=''>About</h1>
                </Link>
              </li>
              <li className='hover:border-b-2 hover:border-black border-b-2 w-1/6 border-b-white transition-all duration-500 ease-in'>
                <Link to='/course' className=''>
                  <h1 className=''>Courses</h1>
                </Link>
              </li>
              <li className='hover:border-b-2 hover:border-black border-b-2 w-1/6 border-b-white transition-all duration-500 ease-in'>
                <Link to='/product' className=''>
                  <h1 className=''>Product</h1>
                </Link>
              </li>
              <li className='hover:border-b-2 hover:border-black border-b-2 w-1/6 border-b-white transition-all duration-500 ease-in'>
                <Link to='/contact' className=''>
                  <h1 className=''>Contact</h1>
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h1 className='text-lg text-black font-bold'>Courses</h1>
            <ul className='flex flex-col gap-3 font-semibold mt-3'>
              <li>Basic Computer</li>
              <li>Web Design</li>
              <li>Graphics</li>
              <li>Networking</li>
              <li>Programming</li>
            </ul>
          </div>
          <div>
            <h1 className='text-lg text-black font-bold'>Contact Us</h1>
            <ul className='flex flex-col gap-3 font-semibold mt-3'>
              <li>
                <div className='flex gap-2 items-center'>
                  <span><FiPhone /></span>
                  <h1>+977 -056-583549</h1>
                </div>
              </li>
              <li>
                <div className='flex gap-2 items-center'>
                  <span><IoMailOutline /></span>
                  <h1>cseparsaa@gmail.com</h1>
                </div>
              </li>
              <li>
                <div className='flex gap-2 items-center'>
                  <span><GrLocation /></span>
                  <h1 className=''>Khairahani-08,Parsa,Chitwan,Nepal</h1>
                </div>
              </li>
              <li>
                <div className='flex px-10 gap-3'>
                  <span><FiFacebook /></span>
                  <span><FiLinkedin /></span>
                  <span><FiTwitter /></span>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <hr className='text-gray-300 h-0.5 mx-20' />
        <div className='flex justify-center items-center text-lg text-gray-500 gap-1 pt-10'>
          <span className=''><FaRegCopyright /></span>
          <h1 className='text-center'>2025
            <span className='font-bold text-black'> Center for Software Education</span>. All right reserved.</h1>
        </div>
      </section>

    </>
  )
}
