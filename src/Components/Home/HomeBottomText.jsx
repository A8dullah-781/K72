import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='flex justify-center py-10 lg:py-2 items-center gap-6 font-[font2]'>
      <Link to={"/projects"} className='text-[5vw] lg:text[3vw] hover:text-[#D3FD50] hover:border-[#D3FD50]  uppercase border-2 border-white rounded-full  px-6 py-'>Projects</Link>
      <Link to={"/agency"} className='text-[5vw] lg:text[3vw] hover:text-[#D3FD50] hover:border-[#D3FD50] uppercase border-2 border-white rounded-full  px-6 py-'>Agency</Link>
    </div>
  )
}

export default HomeBottomText