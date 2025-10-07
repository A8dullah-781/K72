import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useLocation } from 'react-router-dom'

const Stairs = (props) => {

    const stairParentRef = useRef()
    const pageRef = useRef()
    const currentPath = useLocation().pathname

  useGSAP(()=>{

    const tl = gsap.timeline()


     tl.to(stairParentRef.current, {
      display: 'block'
    })

    tl.from('.stair', {
     height: 0,
     stagger:{
      amount:-0.2
     }
    })

    tl.to('.stair', {
      y: '100%',
      stagger:{
        amount: -0.2
      }
    })

    tl.to(stairParentRef.current, {
      display: 'none'
    })

    tl.to('.stair', {
      y: '0%'
    })

    gsap.from(pageRef.current, {
      opacity: 0,
      delay: 1.2,
      scale: 1.2
    })
  }, [currentPath])


  return (
   <div >
     <div ref={stairParentRef} className="h-screen fixed  z-10 w-screen">
          <div className="h-full w-full  flex ">
          <div className='stair h-full w-1/6 bg-black '></div>
          <div className='stair h-full w-1/6 bg-black '></div>
          <div className='stair h-full w-1/6 bg-black '></div>
          <div className='stair h-full w-1/6 bg-black '></div>
          <div className='stair h-full w-1/6 bg-black '></div>
          <div className='stair h-full w-1/6 bg-black '></div>
        </div>
        </div>
        <div ref={pageRef}>{props.children}</div>
   </div>
  )
}

export default Stairs