import React from 'react'
import { Link, useParams } from 'react-router'
import { aboutTeam } from '../utils/TeamsDetailsOfCSE';

export const SideBarTeamDetails = () => {
    console.log(aboutTeam)
        const { slug } = useParams();
        console.log(slug)
        const allObjs = aboutTeam.flat();
        console.log(allObjs)
        const data = allObjs.find((obj) => obj.slug == slug)
        // const data = aboutTeam.find(item => item.find(obj => obj.slug === slug))
        console.log(data)
        console.log(typeof (data))
    return (
        <>
            <Link to={`/about/team-member/${item?.slug}`}>
                <div className=''>
                    <div className='font-bold text-2xl mb-3'>
                        <h1>Others Team Members</h1>
                    </div>
                    <div className='grid grid-rows-4'>
                        {
                            allObjs.map((item, index) => (
                                <div className='' key={index}>
                                    <div className='flex border border-gray-200 rounded-xl gap-3 px-5 py-3'>
                                        <div className='w-[50px]'>
                                            <img className='w-full h-full rounded-xl object-cover' src={item?.img} alt="" />
                                        </div>
                                        <div className=''>

                                            <div className='text-[10px]'>
                                                <h1 className='text-sm font-medium'>{item?.name}</h1>
                                                <h1 className='text-blue-900'>{item?.title}</h1>
                                            </div>
                                            <div className='text-[8px] text-white rounded-xl px-1 text-center w-[60px] bg-orange-600'>
                                                <h1>{item?.scope}</h1>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            ))
                        }

                    </div>

                </div>
            </Link>
        </>
    )
}
