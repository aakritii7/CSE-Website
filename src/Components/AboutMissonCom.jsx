import React from 'react'
import { LuTarget } from "react-icons/lu";
import { GoLightBulb } from "react-icons/go";
import { FaArrowTrendUp } from "react-icons/fa6";
import { FiUsers } from "react-icons/fi";




export const AboutMissonCom = () => {
    const CardData=[
        {
            icon:<LuTarget />,
            color: 'red',
            heading: "Our Mission",
            para: "To empower individuals with cutting edge technology education and provide access to quality computer products,bridging the digital divide in our community."
        },
         {
            icon:<GoLightBulb />,
            color: 'yellow',
            heading: "Our Vision",
            para: "To be the leading technology education center, recognized for excellence in skill development and creating job ready professionals in the IT industry."
        },
         {
            icon:<FaArrowTrendUp />,
            color: 'green',
            heading: "Our Goal",
            para: "Train 10,000+ students by 2026, achieve 95% placement rate for our graduates, and expand our course offerings to include emerging technologies like AI and Cloud Computing."
        },
         {
            icon:<FiUsers />,
            color: 'blue',
            heading: "Future Plans",
            para: "To empower individuals with cutting edge technology education and provide access to quality computer products, bridging the digital divide in our community."
        }
    ]
  return (
    <>
    <section className='py-15 px-20'>
        <div className='grid grid-cols-2 gap-10 text-gray-600'>
            {
                CardData.map((item,index)=>(
                <div key={index} className='py-4 px-3 border border-gray-200 hover:shadow-2xl translate-y-0 hover:-translate-y-4 transition-all duration-1000 ease-initial rounded-2xl'>
                <div className='flex gap-2 items-center font-bold'>
                    <span style={{color:item.color}} className='bg-gray-200 p-2 rounded-xl text-4xl'>{item.icon}</span>
                    <h1 className='text-2xl'>{item.heading}</h1>
                </div>
                <div className='mt-3'>
                    <p className='text-sm font-semibold'>{item.para}</p>
                </div>

            </div>

                ))
            }
        </div>

    </section>

    </>
  )
}
