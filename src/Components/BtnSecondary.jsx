import React from 'react'

export const BtnSecondary = ({ label, icon, icon1, onClick }) => {
    return (
        <div>
            <button onClick={onClick} className='flex font-semibold items-center gap-2 bg-amber-600 border border-amber-600 hover:border-white   hover:bg-transparent transition-all duration-1000 ease-in-out rounded-lg px-7 py-1'>
                <span>{icon}</span>
                <h1>{label}</h1>
                <span>{icon1}</span>
            </button>
        </div>
    )
}
