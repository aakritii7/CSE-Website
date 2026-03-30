import React from 'react'
import { FaGraduationCap } from "react-icons/fa";

export const BtnPrimary = ({label,icon,icon1}) => {
    return (
        <>
            <button className='flex font-semibold items-center gap-2 hover:bg-amber-600 hover:text-white border border-white hover:border-amber-600 transition-all duration-1000 ease-in-out rounded-lg px-7 py-1'>
                <span>{icon}</span>
                <h1>{label}</h1>
                <span>{icon1}</span>
            </button>
        </>
    )
}
