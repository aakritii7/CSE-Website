import React from 'react'
import { Content } from '../Components/Content'
import { CourseCom } from '../Components/CourseCom'
import { ProductCom } from '../Components/ProductCom'


export const HomePage = () => {
  return (
    <>
      <main className='relative'>
        <Content />
        <CourseCom />
        <ProductCom />
      </main>
    </>
  )
}
