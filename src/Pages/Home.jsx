import React from 'react'
import Video from '../Components/Home/Video.jsx'
import HomeHeroText from '../Components/Home/HomeHeroText.jsx'
import HomeBottomText from '../Components/Home/HomeBottomText.jsx'

const Home = () => {
  return (
    <div className='overflow-hidden '>
      <div className='h-screen w-screen  fixed'>
        <Video />
      </div>
      <div className=' w-screen flex flex-col justify-between text-white h-screen relative'>
       <HomeHeroText />
       <HomeBottomText />
      </div>
    </div>
  )
}

export default Home