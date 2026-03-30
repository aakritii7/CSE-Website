import React, { useEffect } from 'react'
import { AboutComFirst } from '../Components/AboutComFirst'
import { AboutComCard } from '../Components/AboutComCard'
import { AboutMeetOur } from '../Components/AboutMeetOur'
import { AboutMissonCom } from '../Components/AboutMissonCom'

export const About = () => {
 
  return (
    <>
    <AboutComFirst/>
    <AboutComCard/>
    <AboutMeetOur/>
    <AboutMissonCom/>
    </>
  )
}
