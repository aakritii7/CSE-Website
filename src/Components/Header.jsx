import React, { useEffect, useState } from 'react'
import logo from '../assets/CSE logo.png'
import { Link, useLocation } from 'react-router'
import { FaBars } from "react-icons/fa";
export const Header = () => {
    const [isMobileNavVisible, setMobileNavVisible] = useState(false);
    const toogleMobileNav = () => {
        setMobileNavVisible(!isMobileNavVisible)
    }

    const location = useLocation();
    const { pathname } = location;
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname])
    return (
        <>
            <section className='w-full bg-gray-100  sticky top-0 z-50'>
                <div className='flex justify-between items-center py-5 lg:px-20 px-5 shadow-lg'>
                    <div className='flex gap-3 items-center'>
                        <div>
                            <img className='w-[50px]' src={logo} alt="" />
                        </div>
                        <div>
                            <h1 className='lg:text-2xl text-lg font-medium lg:block hidden'>Center for Software Education</h1>
                            <h1 className='lg:text-2xl text-lg font-medium lg:hidden block'>CSE</h1>
                        </div>
                    </div>
                    <nav className='lg:flex hidden  gap-10 items-center text-xl font-semibold'>
                        <div>
                            <Link to="/">
                                <h1>Home</h1>
                            </Link>
                        </div>
                        <div>
                            <Link to="/about">
                                <h1>About</h1>
                            </Link>
                        </div>
                        <div>
                            <Link to="/course">
                                <h1>Course</h1>
                            </Link>
                        </div>
                        <div>
                            <Link to="/product">
                                <h1>Product</h1>
                            </Link>
                        </div>
                        <div>
                            <Link to="/contact">
                                <h1>Contact</h1>
                            </Link>
                        </div>
                        <div>
                            <Link to="/form">
                                <button className='bg-blue-800 hover:bg-blue-500 rounded-lg text-gray-200 py-1 px-2 transition-all duration-1000 ease-in'>Entroll Now</button>
                            </Link>
                        </div>
                    </nav>
                    <div className='block lg:hidden'>
                        <FaBars onClick={toogleMobileNav} className='text-xl' />
                    </div>
                </div>


                {/* for mobile nav */}
                <div className={`bg-gray-100 p-5 flex flex-col gap-2 lg:hidden ${isMobileNavVisible ? "block" : "hidden"}`}>
                    <div>
                        <Link to="/">
                            <h1>Home</h1>
                        </Link>
                    </div>
                    <div>
                        <Link to="/about">
                            <h1>About</h1>
                        </Link>
                    </div>
                    <div>
                        <Link to="/course">
                            <h1>Course</h1>
                        </Link>
                    </div>
                    <div>
                        <Link to="/product">
                            <h1>Product</h1>
                        </Link>
                    </div>
                    <div>
                        <Link to="/contact">
                            <h1>Contact</h1>
                        </Link>
                    </div>
                    <div>
                        <Link to="/form">
                            <button className='bg-blue-800 rounded-lg text-gray-200 py-1 px-2 hover:bg-blue-500'>Entroll Now</button>
                        </Link>
                    </div>
                </div>
            </section>
        </>
    )
}
