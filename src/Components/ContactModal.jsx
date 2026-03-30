import React, { useEffect, useState } from 'react'
import { LuSparkles } from "react-icons/lu";
import { FiPhone } from 'react-icons/fi';
import { IoMailOutline } from 'react-icons/io5';
import { GrLocation } from 'react-icons/gr';

import { LuPhone } from 'react-icons/lu';
import { MdOutlineMail } from 'react-icons/md';
import { FaRegUser } from "react-icons/fa6";
import { RiMessageLine } from "react-icons/ri";
import { GrSend } from "react-icons/gr";
import { IoMdClose } from "react-icons/io";


export const ContactModal = ({ handleModalToggle }) => {
    const [contactModal, setContactModal] = useState({
        fullName: "",
        phoneNumber: "",
        emailAddress: "",
        message: ""
    })
    const [errors, setError] = useState({});

    const handleChange = (event) => {
        const { name, value, type } = event.target;

        const data = {
            ...contactModal,
            [name]: value
        }
        setContactModal(data);

        const validationError = validate(data);
        setError(validationError);
        return contactModal;
    };




    const validate = (data) => {
        let errors = {};

        if (!data.fullName.trim()) {
            errors.fullName = "Name is required !";
        }

        if (!data.emailAddress.trim()) {
            errors.emailAddress = "Email Address is required !";
        } else if (!/\S+@\S+\.\S+/.test(data.emailAddress)) {
            errors.emailAddress = "Email Address is required !";
        }

        if (!data.phoneNumber.trim()) {
            errors.phoneNumber = "Phone Number is required !";
        } else if (!/^\+977[9][78]\d{8}$/.test(data.phoneNumber)) {
            errors.phoneNumber = "Phone Number format is Invalid !";
        }

        if (!data.message.trim()) {
            errors.message = "Please write some query !";
        }
        return errors;

    }



    function handleSubmit(e) {
        e.preventDefault();
        // handleModalToggle();
        console.log(contactModal);
    }

    function handleModal(e) {
        e.stopPropagation();
    }

    useEffect(function () {
        document.body.style.overflow = 'hidden'

        return function () {
            document.body.style.overflow = 'auto'
        }
    }, [])

    return (
        <>
            <section onClick={handleModalToggle} className='transition-all duration-500 scale-110 py-10 bg-black/70 fixed z-100 top-0 bottom-0 right-0 left-0 flex justify-center'>
                <div onClick={handleModal} className='grid grid-cols-2 m-auto w-[950px] border border-gray-300 rounded-2xl overflow-hidden'>
                    {/* Left-bar */}
                    <div className='bg-gradient-to-b from-blue-800 to-blue-500 px-10 py-10 text-white rounded-l-2xl'>
                        <div className='bg-gray-50/20 rounded-xl inline-block py-0.5 px-2'>
                            <div className='flex items-center gap-2 font-semibold '>
                                <span><LuSparkles /></span>
                                <h1>Let's Connect</h1>
                            </div>
                        </div>

                        <div className='text-3xl/8 py-8 font-bold'>
                            <h1>Start Your </h1>
                            <h1>Learning Journey</h1>
                        </div>
                        <div>
                            <p>Have questions about our courses or services? We've here to help you take the first step towards your tech career.</p>
                        </div>
                        <div className='mt-20'>
                            <ul className='flex flex-col gap-3'>
                                <li>
                                    <div className='flex gap-5 items-center'>
                                        <div className='text-3xl bg-gray-50/40 p-2 rounded-xl'>
                                            <span><FiPhone /></span>
                                        </div>
                                        <div>
                                            <h1 className='text-sm text-gray-200'>PHONE</h1>
                                            <h1 className='font-semibold'>+977 -056-583549</h1>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className='flex gap-5 items-center'>
                                        <div className='text-3xl bg-gray-50/40 p-2 rounded-xl'>
                                            <span><IoMailOutline /></span>
                                        </div>
                                        <div>
                                            <h1 className='text-sm text-gray-200'>EMAIL</h1>
                                            <h1 className='font-semibold'>cseparsaa@gmail.com</h1>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className='flex gap-5 items-center'>
                                        <div className='text-3xl bg-gray-50/40 p-2 rounded-xl'>
                                            <span><GrLocation /></span>
                                        </div>
                                        <div>
                                            <h1 className='text-sm text-gray-200'>LOCATION</h1>
                                            <h1 className='font-semibold'>Khairahani-08,Parsa,Chitwan,Nepal</h1>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </div>

                    </div>

                    {/* Right-bar */}
                    <div className='px-10 py-5 relative bg-white '>
                        <div onClick={handleModalToggle} className='cursor-pointer absolute right-10 text-red-800 bg-gray-300 rounded-full p-2'>
                            <span className=''><IoMdClose /></span>
                        </div>
                        <div>
                            <h1 className='text-2xl font-bold mb-2'>Send Us a Message</h1>
                            <p className='text-sm font-semibold text-gray-700 mb-5'>Fill out the form and we'll get back to you within 24 hours</p>
                        </div>

                        {/* form */}
                        <form onSubmit={handleSubmit}>
                            <div>
                                <ul className='grid grid-cols-2 gap-5'>
                                    <li className='flex flex-col gap-2'>
                                        <label htmlFor="" className='flex items-center gap-2'>
                                            <span><FaRegUser /></span>
                                            <h1>Full Name</h1>
                                            <span className='text-red-600'>*</span>
                                        </label>
                                        <input name="fullName" value={contactModal.fullName} onChange={handleChange} className='outline-none border border-gray-200 bg-gray-300 text-sm rounded-lg p-2' type="text" placeholder='Enter your Full name' />
                                        <p className='text-red-600'>{errors.fullName}</p>
                                    </li>

                                    <li className='flex flex-col gap-2'>
                                        <label htmlFor="" className='flex items-center gap-2'>
                                            <span><LuPhone /></span>
                                            <h1>Phone Number </h1>
                                            <span className='text-red-600'>*</span>
                                        </label>
                                        <input name='phoneNumber' value={contactModal.phoneNumber} onChange={handleChange} className='outline-none border border-gray-200 bg-gray-300 text-sm rounded-lg p-2' type="text" placeholder='+977 98XXXXXXXX' />
                                        <p className='text-red-500'>{errors.phoneNumber}</p>
                                    </li>

                                </ul>
                                <ul>
                                    <li className='flex flex-col gap-2'>
                                        <label htmlFor="" className='flex items-center gap-2'>
                                            <span><MdOutlineMail /></span>
                                            <h1>Email Address </h1>
                                            <span className='text-red-600'>*</span>
                                        </label>
                                        <input name='emailAddress' value={contactModal.emailAddress} onChange={handleChange} className='outline-none border border-gray-200 rounded-lg bg-gray-300 text-sm p-2' type="email" placeholder='your.email@example.com' />
                                        <p className='text-red-600'>{errors.emailAddress}</p>
                                    </li>
                                    <li className='flex flex-col gap-2'>
                                        <label htmlFor="" className='flex items-center gap-2'>
                                            <span><RiMessageLine /></span>
                                            <h1>Your Message </h1>
                                            <span className='text-red-600'>*</span>
                                        </label>
                                        <textarea name="message" value={contactModal.message} onChange={handleChange} id="" className='outline-none border border-gray-200 bg-gray-300 rounded-lg text-sm p-2 h-[100px]' placeholder='Tell us about your learning goals or any questions you have...'></textarea>
                                        <p className='text-red-500'>{errors.message}</p>
                                    </li>
                                </ul>
                            </div>
                            <div>
                                <div>
                                    <button type='submit' className='bg-blue-800 mt-5 flex gap-2 items-center justify-center w-full py-2 rounded-xl text-lg text-white'>
                                        <span><GrSend /></span>
                                        <h1>Send Message</h1>
                                    </button>
                                </div>
                                <div>
                                    <p className='text-gray-600 text-sm mt-5'>By submitting, you agree to our privacy and terms of service.</p>
                                </div>
                            </div>
                        </form>


                    </div>

                </div>
            </section>
        </>
    )
}
