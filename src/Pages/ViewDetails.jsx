import React from 'react'
import { useParams } from 'react-router'
// import { courseData } from '../utils/course'
import { courseData } from '../utils/course';
import { ViewDetails } from '../Components/ViewDetails';
import { ViewDetails1 } from '../Components/ViewDetails1';

export const AboutViewDetail = () => {
  const { slug } = useParams();
  const data = courseData.find((item) => item.slug == slug);
  return (
    <div>
      <ViewDetails course={data} />
      <ViewDetails1 course={data} achivement={data.achivement} aboutThisCoursePara={data.aboutThisCoursePara} syallabus={data.syallabus} discountCard={data.discountCard} goals={data.goals} infos={data.infos} />
    </div>
  )
}