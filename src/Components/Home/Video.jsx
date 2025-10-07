import React from 'react'
import vid from '../../assets/homevid.mp4'

const Video = () => {
  return (
    <div className='h-full w-full'>
        <video className='h-full w-full object-cover' autoPlay loop muted 
        src={vid}/>
    </div>
  )
}

export default Video