import React, { useEffect, useState } from 'react'
import { FaRegUser } from "react-icons/fa6";
import { MdOutlineMail } from "react-icons/md";
import { LuPhone } from "react-icons/lu";
import { MdOutlineCalendarToday } from "react-icons/md";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { LuBuilding } from "react-icons/lu";
import { FiBookOpen } from "react-icons/fi";
import { TbUsers } from "react-icons/tb";
import { HiOutlineCheckCircle } from "react-icons/hi";
import { RiGraduationCapLine } from "react-icons/ri";
import { FaRegFileAlt } from "react-icons/fa";





export const Form2 = () => {
    // const [firstname,setFirstName]=useState("");
    // const [lastname,setLastName]=useState("");
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        alternatePhone: "",
        dob: "",
        gender: "",
        streetCity: "",
        Mulicipality: "",
        district: "",
        postalCode: "",
        highestQualification: "",
        institutionName: "",
        yearOfPassing: "",
        computerSkills: "",
        course: "",
        timing: "",
        parentName: "",
        parentPhoneNumber: "",
        relationship: "",
        aboutUs: "",
        specialRequiremnet: "",
        termsCondition: "false"
    })

    // const [password,setPassword]=useState("");
    const [errors, setErrors] = useState("");

    // This single function handles all inputs regardless of type (text, email, password, etc.)
    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;
        // It checks if the input is a checkbox and uses 'checked', otherwise uses 'value'
        const newValue = type === 'checkbox' ? checked : value;

        const data = {
            ...formData,
            [name]: newValue
        }
        setFormData(data);

        // 2. Validate the specific field immediately after updating the data in memory
        const fieldErrors = validateForm(data);

        // 3. Update the errors state for *only* the specific field that changed
        setErrors(prevErrors => ({
            ...prevErrors,
            [name]: fieldErrors[name] || null
        }));

        // Return the updated data object for setFormData
        return formData;


    };


    const validateForm = (data) => {
        let errors = {};

        if (!data.firstName.trim()) {
            errors.firstName = 'Name is required';
        } else if (data.firstName.length < 3) {
            errors.firstName = 'First Name must be at least 3 characters';
        }

        if (!data.lastName.trim()) {
            errors.lastName = 'Last Name is required';
        } else if (data.lastName.length < 3) {
            errors.lastName = 'Last Name must be at least 3 characters';
        }
        if (!data.email.trim()) {
            errors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(data.email)) {
            // A simple regex for email format validation
            errors.email = 'Email address is invalid';
        }
        console.log(data.phoneNumber);
        if (!data.phoneNumber.trim()) {
            errors.phoneNumber = "Phone Number is required";
        } else if (!/^\+977[9][78]\d{8}$/.test(data.phoneNumber)) {
            errors.phoneNumber = "Phone Number is invalid";
            // /^[0-9]{10}$/

        }
        if (!data.alternatePhone.trim()) {
            errors.alternatePhone = "Phone Number is required";
        } else if (!/^\+977[9][78]\d{8}$/.test(data.alternatePhone)) {
            errors.alternatePhone = "Phone Number is invalid";

        }
        if (!data.dob.trim()) {
            errors.dob = "Birth of date is required";
        }

        if (!data.streetCity.trim()) {
            errors.streetCity = "Street/Tole city is required";
        } else if (data.streetCity.length < 3) {
            errors.streetCity = "Street/Tole character at least 3";
        }

        if (!data.Mulicipality.trim()) {
            errors.Mulicipality = "Mulicipality is required";
        } else if (data.Mulicipality.length < 3) {
            errors.Mulicipality = "Mulicipality character at least 3";
        }
        if (!data.district.trim()) {
            errors.district = "District is required";
        } else if (data.district.length < 3) {
            errors.district = "At least 3 character is required";
        }

        if (!data.postalCode.trim()) {
            errors.postalCode = "Postal code is required";
        } else if (!/^\d{5}$/.test(data.postalCode)) {
            errors.postalCode = "Postal code is invalid";
        }


        if (!data.institutionName.trim()) {
            errors.institutionName = "Institution name is required";
        } else if (data.institutionName.length < 3) {
            errors.institutionName = "At least 3 character required";
        }

        if (!data.yearOfPassing.trim()) {
            errors.yearOfPassing = "Passed Out year is required";
        } else if (!/^\d{3}$/.test(data.yearOfPassing)) {
            errors.yearOfPassing = "Year is invalid";
        }

        if (!data.parentName.trim()) {
            errors.parentName = "Parents Name is required";
        } else if (data.parentName.length < 3) {
            errors.parentName = "Atleast 3 character is required";
        }
        console.log(data.parentPhoneNumber);
        if (!data.parentPhoneNumber.trim()) {
            errors.parentPhoneNumber = "Phone Number is required";
        } else if (!/^\+977[9][78]\d{8}$/.test(data.parentPhoneNumber)) {
            errors.parentPhoneNumber = "Invalid Phone Number";

        }
        if (!data.specialRequiremnet.trim()) {
            errors.specialRequiremnet = "Your question is required";
        } else if (data.specialRequiremnet.length < 5) {
            errors.specialRequiremnet = "Atleast 5 character is required";
        }

        // Return the errors object (empty if the form is valid)
        return errors;
    };

    function handleSubmit(e) {
        e.preventDefault();
        // useEffect(function () {
        //     try {
        //         async function apiCalling() {
        //             const res = await fetch('api-here',{
        //                 method: 'POST',
        //                 headers: {
        //                     'Content-Type': 'application/json',
        //                 },
        //                 body: JSON.stringify(formData)
        //             })
        //         }
        //     } catch (error) {
        //         console.error(error.message)
        //     }
        // }, [])

        console.log(formData);
    }

    return (
        <>
            <section>
                <form onSubmit={handleSubmit}>
                    <div className='flex flex-col gap-10 justify-center items-center py-10'>
                        {/* Personal Information */}
                        <div className='flex flex-col w-[800px] gap-2 border-2 font-semibold shadow-xl border-gray-200 rounded-2xl py-10 px-10 '>
                            <div className='flex gap-3 items-center'>
                                <div>
                                    <span className='bg-gray-200 text-lg rounded-xl p-4 flex justify-center items-center'><FaRegUser /></span>
                                </div>
                                <div>
                                    <h1 className='text-lg font-semibold'>Personal Information</h1>
                                    <p className='text-gray-500'>Please provide your personal details</p>
                                </div>
                            </div>
                            <div className='bg-gray-200 h-0.5 rounded-sm mb-4 mt-3'></div>
                            {/* Form */}
                            <div>
                                <ul className='grid grid-cols-2 gap-5'>
                                    <li className='flex flex-col gap-2'>
                                        <label htmlFor="">First Name <span className='text-red-600'>*</span></label>
                                        <input name="firstName" value={formData.firstName} onChange={handleChange} className='outline-none border border-gray-200 rounded-lg p-2 font-semibold' type="text" placeholder='Enter your First name' />
                                        {/* {errors && <p>{errors}</p>} */}
                                        <p className='text-red-600'>{errors.firstName}</p>
                                    </li>
                                    <li className='flex flex-col gap-2'>
                                        <label htmlFor="">Last Name <span className='text-red-600'>*</span></label>
                                        <input name="lastName" value={formData.lastName} onChange={handleChange} className='outline-none border border-gray-200 rounded-lg p-2 font-semibold' type="text" placeholder='Enter your Last name' />
                                        <p className='text-red-600'>{errors.lastName}</p>
                                    </li>
                                    <li className='flex flex-col gap-2'>
                                        <label htmlFor="" className='flex items-center gap-2'>
                                            <span><MdOutlineMail /></span>
                                            <h1>Email Address </h1>
                                            <span className='text-red-600'>*</span>
                                        </label>
                                        <input name='email' value={formData.email} onChange={handleChange} className='outline-none border border-gray-200 rounded-lg p-2 font-semibold' type="email" placeholder='your.email@example.com' />
                                        <p className='text-red-600'>{errors.email}</p>
                                    </li>
                                    <li className='flex flex-col gap-2'>
                                        <label htmlFor="" className='flex items-center gap-2'>
                                            <span><LuPhone /></span>
                                            <h1>Phone Number </h1>
                                            <span className='text-red-600'>*</span>
                                        </label>
                                        <input name='phoneNumber' value={formData.phoneNumber} onChange={handleChange} className='outline-none border border-gray-200 rounded-lg p-2 font-semibold' type="text" placeholder='+977 98XXXXXXXX' />
                                        <p className='text-red-500'>{errors.phoneNumber}</p>
                                    </li>
                                    <li className='flex flex-col gap-2'>
                                        <label htmlFor="" className='flex items-center gap-2'>
                                            <h1>Alternate Phone Number </h1>
                                        </label>
                                        <input name='alternatePhone' value={formData.alternatePhone} onChange={handleChange} className='outline-none border border-gray-200 rounded-lg p-2 font-semibold' type="text" placeholder='+977 98XXXXXXXX' />
                                        <p className='text-red-600'>{errors.alternatePhone}</p>
                                    </li>
                                    <li className='flex flex-col gap-2'>
                                        <label htmlFor="" className='flex items-center gap-2'>
                                            <span><MdOutlineCalendarToday /></span>
                                            <h1>Date of Birth </h1>
                                        </label>
                                        <input name="dob" value={formData.dob} onChange={handleChange} className='outline-none border border-gray-200 text-gray-500 rounded-lg p-2 font-semibold' type="date" placeholder='Enter your Last name' />
                                        <p className='text-red-600'>{errors.dob}</p>
                                    </li>
                                    <li className='flex flex-col gap-2'>
                                        <label htmlFor="" className=''>Gender</label>
                                        <div className='flex gap-3'>
                                            <input name='gender' value="Male" onChange={handleChange} type='radio' />Male
                                            <input name='gender' value="Female" onChange={handleChange} type='radio' />Female
                                            <input name='gender' value="Other" onChange={handleChange} type='radio' />Other
                                        </div>
                                        <p className='text-red-600'>{errors.gender}</p>
                                    </li>
                                </ul>
                            </div>
                        </div>


                        {/* Address Information */}
                        <div className='flex flex-col w-[800px] gap-2 border-2 font-semibold shadow-xl border-gray-200 rounded-2xl py-10 px-10 '>
                            <div className='flex gap-3 items-center'>
                                <div>
                                    <span className='bg-gray-200 text-xl rounded-xl p-4 flex justify-center items-center'><HiOutlineLocationMarker /></span>
                                </div>
                                <div>
                                    <h1 className='text-lg font-semibold'>Address Information</h1>
                                    <p className='text-gray-500'>Your current residential address</p>
                                </div>
                            </div>
                            <div className='bg-gray-200 h-0.5 rounded-sm mb-4 mt-3'></div>
                            {/* Form */}
                            <div>
                                <ul className='w-full mb-5'>
                                    <li className='flex flex-col gap-2'>
                                        <label htmlFor=""> Street Address/Tole</label>
                                        <input name='streetCity' value={formData.streetCity} onChange={handleChange} className='outline-none border border-gray-200 rounded-lg p-2 font-semibold' type="text" placeholder='Enter Street Address or tole name' />
                                        <p className='text-red-600'>{errors.streetCity}</p>
                                    </li>
                                </ul>
                                <ul className='grid grid-cols-2 gap-5'>
                                    <li className='flex flex-col gap-2'>
                                        <label htmlFor=""> City/Municipality</label>
                                        <input value={formData.Mulicipality} name='Mulicipality' onChange={handleChange} className='outline-none border border-gray-200 rounded-lg p-2 font-semibold' type="text" placeholder='e.g, Kathmandu' />
                                        <p className='text-red-600'>{errors.Mulicipality}</p>
                                    </li>
                                    <li className='flex flex-col gap-2'>
                                        <label htmlFor="">District</label>
                                        <input value={formData.district} name='district' onChange={handleChange} className='outline-none border border-gray-200 rounded-lg p-2 font-semibold' type="text" placeholder='e.g, Kathmandu' />
                                        <p className='text-red-600'>{errors.district}</p>
                                    </li>

                                    <li className='flex flex-col gap-2'>
                                        <label htmlFor="">Postal Code</label>
                                        <input value={formData.postalCode} name='postalCode' onChange={handleChange} className='outline-none border border-gray-200 rounded-lg p-2 font-semibold' type="text" placeholder='e.g, 44600' maxLength="5" />
                                        <p className='text-red-600'>{errors.postalCode}</p>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Educational Background */}
                        <div className='flex flex-col w-[800px] gap-2 border-2 font-semibold shadow-xl border-gray-200 rounded-2xl py-10 px-10 '>
                            <div className='flex gap-3 items-center'>
                                <div>
                                    <span className='bg-red-300 text-xl rounded-xl p-4 flex justify-center items-center'><FiBookOpen /></span>
                                </div>
                                <div>
                                    <h1 className='text-lg font-semibold'>Educational Background</h1>
                                    <p className='text-gray-500'>Your academic qualifications</p>
                                </div>
                            </div>
                            <div className='bg-gray-200 h-0.5 rounded-sm mb-4 mt-3'></div>
                            {/* Form */}
                            <div>
                                <ul className='grid grid-cols-2 gap-5'>
                                    <li className='flex flex-col gap-2'>
                                        <label htmlFor=""> Higest Qualification</label>
                                        <select onChange={handleChange} value={formData.highestQualification} className='outline-none border border-gray-200 text-gray-500 rounded-lg p-2 font-semibold' name="highestQualification" id="">
                                            <option disabled hidden>Select your qualification</option>
                                            <option value="SEE">SEE</option>
                                            <option value="+2">+2</option>
                                            <option value="Bachelor">Bachelor</option>
                                        </select>
                                    </li>
                                    <li className='flex flex-col gap-2'>
                                        <label htmlFor="" className='flex items-center gap-2'>
                                            <span><LuBuilding /></span>
                                            <h1>Institution Name </h1>
                                        </label>
                                        <input value={formData.institutionName} name='institutionName' onChange={handleChange} className='outline-none border border-gray-200 text-gray-500 rounded-lg p-2 font-semibold' type="text" placeholder='Name of your school/college' />
                                        <p className='text-red-600'>{errors.institutionName}</p>
                                    </li>
                                    <li className='flex flex-col gap-2'>
                                        <label htmlFor=""> Year of passing</label>
                                        <input value={formData.yearOfPassing} name='yearOfPassing' onChange={handleChange} className='outline-none border border-gray-200 rounded-lg p-2 font-semibold' type="year" placeholder='e.g, 2023' maxLength="4" />
                                        <p className='text-red-600'>{errors.yearOfPassing}</p>
                                    </li>
                                    <li className='flex flex-col gap-2'>
                                        <label htmlFor=""> Previous Computer Experience</label>
                                        <select value={formData.computerSkills} onChange={handleChange} className='outline-none border border-gray-200 text-gray-500 rounded-lg p-2 font-semibold' name="computerSkills" id="">
                                            <option value="" hidden disabled>Select experience level</option>
                                            <option value="Basic typing skills">Basic typing skills</option>
                                            <option value="Graphics Designing">Graphics Designing</option>
                                            <option value="Web Development">Web Development</option>
                                            <option value="Software Development">Software Development</option>
                                            <option value="Hardware Development">Hardware Development</option>
                                        </select>
                                    </li>

                                </ul>
                            </div>
                        </div>


                        {/* Course Selection */}
                        <div className='flex flex-col w-[800px] gap-2 border-2 font-semibold shadow-xl border-gray-200 rounded-2xl py-10 px-10 '>
                            <div className='flex gap-3 items-center'>
                                <div>
                                    <span className='bg-blue-800 text-white text-xl rounded-xl p-4 flex justify-center items-center'><RiGraduationCapLine /></span>
                                </div>
                                <div>
                                    <h1 className='text-lg font-semibold'>Course Selection</h1>
                                    <p className='text-gray-500'>Your academic qualifications</p>
                                </div>
                            </div>
                            <div className='bg-gray-200 h-0.5 rounded-sm mb-4 mt-3'></div>
                            {/* Form */}
                            <div>
                                <ul className='grid grid-cols-2 gap-5'>
                                    <li className='flex flex-col gap-2'>
                                        <label htmlFor=""> Select Course <span className='text-red-600'>*</span></label>
                                        <select value={formData.course} onChange={handleChange} className='outline-none border border-gray-200 text-gray-500 rounded-lg p-2 font-semibold' name="course" id="">
                                            <option value="" disabled hidden>Choose a course</option>
                                            <option value="Basic Computer Course">Basic Computer Course</option>
                                            <option value="Web Designing">Web Designing</option>
                                            <option value="Hardware and Networking">Hardware and Networking</option>
                                            <option value="Professional Video Editing">Professional Video Editing</option>
                                            <option value="Bussiness Accounting">Bussiness Accounting</option>
                                            <option value="Office Management">Office Management</option>
                                            <option value="Programming">Programming</option>
                                        </select>
                                    </li>

                                    <li className='flex flex-col gap-2'>
                                        <label htmlFor=""> Preffered Class Trainning </label>
                                        <select value={formData.timing} onChange={handleChange} className='outline-none border border-gray-200 text-gray-500 rounded-lg p-2 font-semibold' name="timing" id="">
                                            <option value="" disabled hidden>Select Timing</option>
                                            <option value="7:00 to 9:00 AM">7:00 to 9:00 AM</option>
                                            <option value="9:00 to 11:00 AM">9:00 to 11:00 AM</option>
                                            <option value="11:00 AM to 1:00 PM">11:00 AM to 1:00 PM</option>
                                            <option value="1:00 PM to 3:00 PM">1:00 PM to 3:00 PM</option>
                                            <option value="3:00 PM to 5:00 PM">3:00 PM to 5:00 PM</option>
                                        </select>
                                    </li>

                                </ul>
                            </div>
                        </div>


                        {/* Guardian/Emergency Contact */}
                        <div className='flex flex-col w-[800px] gap-2 border-2 font-semibold shadow-xl border-gray-200 rounded-2xl py-10 px-10 '>
                            <div className='flex gap-3 items-center'>
                                <div>
                                    <span className='bg-gray-100 text-xl rounded-xl p-4 flex justify-center items-center'><TbUsers /></span>
                                </div>
                                <div>
                                    <h1 className='text-lg font-semibold'>Guardian/Emergency Contact</h1>
                                    <p className='text-gray-500'>Contact person in case of emergency</p>
                                </div>
                            </div>
                            <div className='bg-gray-200 h-0.5 rounded-sm mb-4 mt-3'></div>
                            {/* Form */}
                            <div>
                                <ul className='grid grid-cols-2 gap-5'>
                                    <li className='flex flex-col gap-2'>
                                        <label htmlFor="" className='flex items-center gap-2'>Guardian/Parent Name</label>
                                        <input value={formData.parentName} name='parentName' onChange={handleChange} className='outline-none border border-gray-200 text-gray-500 rounded-lg p-2 font-semibold' type="text" placeholder='Full Name of Guardian' />
                                        <p className='text-red-600'>{errors.parentName}</p>
                                    </li>
                                    <li className='flex flex-col gap-2'>
                                        <label htmlFor=""> Relationship</label>
                                        <select value={formData.relationship} onChange={handleChange} className='outline-none border border-gray-200 text-gray-500 rounded-lg p-2 font-semibold' name="relationship" id="">
                                            <option value="" disabled hidden>Select relationship</option>
                                            <option value="Grandfather">Grandfather</option>
                                            <option value="Grandmother">Grandmother</option>
                                            <option value="Father">Father</option>
                                            <option value="Mother">Mother</option>

                                        </select>
                                    </li>
                                    <li className='flex flex-col gap-2'>
                                        <label htmlFor="" className='flex items-center gap-2'>Guardian's Phone Number</label>
                                        <input name='parentPhoneNumber' onChange={handleChange} value={formData.parentPhoneNumber} className='outline-none border border-gray-200 text-gray-500 rounded-lg p-2 font-semibold' type="text" placeholder='+977 98XXXXXXXX' />
                                        <p className='text-red-600'>{errors.parentPhoneNumber}</p>
                                    </li>

                                </ul>
                            </div>
                        </div>

                        {/* Additional Information */}
                        <div className='flex flex-col w-[800px] gap-2 border-2 font-semibold shadow-xl border-gray-200 rounded-2xl py-10 px-10 '>
                            <div className='flex gap-3 items-center'>
                                <div>
                                    <span className='bg-gray-100 text-xl rounded-xl p-4 flex justify-center items-center'><FaRegFileAlt /></span>
                                </div>
                                <div>
                                    <h1 className='text-lg font-semibold'>Additional Information</h1>
                                    <p className='text-gray-500'>Help us serve you better</p>
                                </div>
                            </div>
                            <div className='bg-gray-200 h-0.5 rounded-sm mb-4 mt-3'></div>
                            {/* Form */}
                            <div>
                                <ul className='grid gap-5'>

                                    <li className='flex flex-col gap-2'>
                                        <label htmlFor="">How did you hear about us?</label>
                                        <select value={formData.aboutUs} onChange={handleChange} className='outline-none border border-gray-200 text-gray-500 rounded-lg p-2 font-semibold' name="aboutUs" id="">
                                            <option value="" hidden disabled>Select an option</option>
                                            <option value="Good">Good</option>
                                            <option value="Excellent">Excellent</option>
                                            <option value="Neutral">Neutral</option>
                                        </select>
                                    </li>
                                    <li className='flex flex-col gap-2'>
                                        <label htmlFor="" className='flex items-center gap-2'>Special Requirements or Questions</label>
                                        <textarea value={formData.specialRequiremnet} onChange={handleChange} name="specialRequiremnet" className='outline-none border border-gray-200 text-gray-500 rounded-lg p-2 font-semibold' placeholder="Any special requirements or medical conditions, or questions you'd like us to know..." id=""></textarea>
                                        <p className='text-red-600'>{errors.specialRequiremnet}</p>
                                        {/* <input className='outline-none border border-gray-200 text-gray-500 rounded-lg p-2 font-semibold' type="text" placeholder='+977 98XXXXXXXX' /> */}
                                    </li>

                                </ul>
                            </div>
                        </div>

                        {/* Button */}

                        <div className='flex flex-col w-[800px] gap-2 border-2 font-semibold shadow-xl border-gray-200 rounded-2xl py-10 px-10 bg-gray-100'>
                            <div>
                                <div className=''>
                                    <input className='size-4' name='termsCondition' value='termsCondition' onChange={handleChange} type="checkbox" />
                                    <label className='ml-4 text-gray-900 font-semibold' htmlFor="">I hereby declare that all the information provided above is true and correct to the best of my knowledge. I agree to the terms and conditions and privacy policy of the institute. <span className='text-red-600'>*</span></label>
                                    <p>{errors.termsCondition}</p>
                                </div>
                                <div className='py-10 px-15 flex gap-5 text-center'>
                                    <button type='cancel' className='rounded-xl text-xl text-gray-900 border border-gray-300 py-2 px-10 bg-white hover:bg-blue-900 hover:text-white transition-all duration-500 ease-in'>Cancel</button>
                                    <button type='submit' className='flex text-xl gap-3 items-center rounded-xl border border-gray-300 py-4 px-15 bg-blue-900 text-white hover:bg-white hover:text-gray-900 transition-all duration-500 ease-in'>
                                        <span><HiOutlineCheckCircle /></span>
                                        <h1>Submit Enrollment Application</h1>
                                    </button>
                                </div>
                                <div className='text-gray-500 text-center'>
                                    <h1>After submission, our team will contact you within 24 hour to confirm your enrollment.</h1>
                                </div>
                            </div>

                        </div>

                    </div>
                </form>
            </section>
        </>
    )
}
