import React from 'react'

import classroomBg from '../assets/bg-about-classroom.jpg';
export const AboutComFirst = () => {
  return (
    <>
    <section className='py-15 px-20'>
        {/* <div className='relative'>
            <img className='w-full h-[500px] object-cover' src={classroomBg} alt="" />
            <div className='absolute flex flex-col justify-center top-0 left-0 right-0 bottom-0 bg-gradient-to-t from-white/100 to-white/50'>
               <div className=''>
                <h1 className='text-2xl font-bold'>Who are you?</h1>
                <p>
                 Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda deserunt unde reiciendis esse ipsum culpa omnis et nemo dolores, est, molestias voluptates tempora provident distinctio. Consequatur voluptate necessitatibus hic minus voluptatum saepe, corrupti illo officia quo dolorum incidunt iure, facere deserunt provident amet ex dolore accusamus perspiciatis ipsam culpa quisquam! Dolor dolorem harum optio quibusdam voluptatem praesentium illo vitae nihil doloremque, aperiam ipsum debitis libero vel aliquam sunt ad, aspernatur quod, necessitatibus reprehenderit dolore corporis animi? Quidem illo alias non repudiandae omnis laboriosam error eaque deleniti porro, magni suscipit quas pariatur eos nihil, sint dicta consequatur soluta? Facilis, qui laborum!
               </p>
               </div>
            </div>
        </div> */}
        <div className='bg-[linear-gradient(to_top,rgba(255,255,255,1),rgba(255,255,255,0.2)),url(./assets/bg-about-classroom.jpg)] w-full h-[500px] shadow-xl relative rounded-2xl'>
        <div className='absolute bottom-0 text-gray-700 font-semibold py-10 pr-30 pl-10'>
                <h1 className='text-4xl font-bold mb-5'>Who we are?</h1>
                <p className='text-sm text-gray-600'>
                We are dedicated computer training institute commited to bridging the gap between technology and people.
                Our mission is to provide hands-on education in both hardware and software, empowering students, professionals,
                and community members with skills that matter in the real world. Beyond trainning, we also offer reliable
                 hardware sales and support, ensuring that every learner has access to the tools they need 
                  to succeed. Wit experienced instructors, practical courses, and a focus on accessibility, we 
                  stand as your trusted partner in building afuture shaped by technology.
               </p>
               </div>

        </div>
    </section>

    </>
  )
}
