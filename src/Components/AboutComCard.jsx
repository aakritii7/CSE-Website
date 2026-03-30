import React from 'react'
import { FiAward } from "react-icons/fi";
import { RiGraduationCapLine } from "react-icons/ri";
import { LuChartNoAxesCombined } from "react-icons/lu";


export const AboutComCard = () => {
    const cardData = [
        {
            icon: <FiAward />,
            years: "20+",
            color: "#89cff0",
            para: "Years of Excellence"
        },
        {
            icon: <RiGraduationCapLine />,
            years: "5000+",
            color:"orange",
            para: "Students Trained"
        },
        {
            icon: <LuChartNoAxesCombined />,
            years: "90%",
            color: "#74b3ce",
            para: "Placement rate"

        }
    ]
    return (
        <>
            <section className='py-15 px-20'>
                <div className='grid grid-cols-3 gap-15 text-white'>
                    {
                        cardData.map((item, index) => (
                            <div style={{backgroundColor:item.color}} key={index} className='rounded-2xl hover:shadow-2xl translate-y-0 hover:-translate-y-4 transition all duration-1000 ease-in-out flex flex-col justify-center items-center py-5'>
                                <span className='text-4xl mb-2'>{item.icon}</span>
                                <h1 className='text-3xl mb-1 font-bold'>{item.years}</h1>
                                <h1 className='text-lg font-bold'>{item.para}</h1>
                            </div>
                        ))
                    }
                </div>
            </section>

        </>
    )
}
