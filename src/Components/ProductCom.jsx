import React from 'react'
import laptop from '../imageProduct/laptop.jpg';
import desktop from '../imageProduct/desktop computer.jpg';
import keyboard from '../imageProduct/keybboard.jpg';
import mouse from '../imageProduct/mosue.jpg';
import router from '../imageProduct/router.jpg';
import ssd from '../imageProduct/ssd.jpg';
import { BtnSecondary } from './BtnSecondary';


export const ProductCom = () => {

  const data=[
    {
      image:laptop,
      heading:"Gaming Laptop",
      price:"NRS 70000"
    },
    
    {
      image:keyboard,
      heading:"Gaming Keyboard",
      price:"NRS. 2,500"
    },
    {
      image:mouse,
      heading:"Mouse",
      price:"NRS. 500"
    },
    {
      image:desktop,
      heading:"Gaming PC",
      price:"NRS. 1,06,000"
    },
    {
      image:ssd,
      heading:"SSD 1 TB",
      price:"NRS. 4,500"
    },
    {
      image:router,
      heading:"Router",
      price:"NRS. 6000"
    }

  ]
  return (
    <>
    <hr className='text-gray-300'/>
    <section className=''>
        <div className='py-10 px-20'>
            <div>
                <div className='flex flex-col text-center'>
                <h1 className='text-4xl font-bold mb-5'>Tech Products</h1>
                <p className='w-[700px] m-auto text-gray-700 text-lg font-semibold'>Shops the latest computers, laptops, and components at competitive prices</p>
                <h1 className='bg-amber-600 h-0.5 w-[200px] m-auto mt-3'></h1>
            </div>
            </div>
        </div>
        {/* Content Part */}
        <div className='grid grid-cols-3 py-10 px-20 gap-10'>
          {
            data.map((item,index)=>(
              <div key={index} className='border border-gray-200 translate-y-0 hover:-translate-y-4 transition-all duration-1000 ease-initial hover:shadow-xl rounded-2xl'>
            <div>
            <img className='rounded-t-2xl h-[220px] w-full' src={item.image} alt="" />
          </div>
          <div className='py-3'>
            <h1 className='text-center text-xl font-semibold text-gray-700'>{item.heading}</h1>
            <p className='text-center text-amber-600 font-semibold text-sm'>{item.price}</p>
          </div>
          <div className='flex mb-5 justify-center items-center'>
          <BtnSecondary label="Add to cart"/>
          </div>
          </div>
            ))
          }
        </div>
    </section>

    </>
  )
}
