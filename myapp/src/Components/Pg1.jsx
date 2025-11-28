import React from 'react'
import { useState } from 'react'

function Pg1({visible,setclick,click}) {
  const [first, setfirst] = useState(true)
  return (
     
     <>
     {/* pg1 */}
        <div id='home' className='relative w-[100%]  lg:h-[53rem] h-[42rem] bg-[#374151] lg:flex'>
          <div  className='h-20 lg:hidden  w-[100%] bg-[#374151]'>
            <button onClick={()=>{
              visible()
              setclick(!click)
              }}>

               
              {!click? <img className='w-8 h-8 ml-106 hover:cursor-pointer mt-8' src="https://img.icons8.com/?size=100&id=36389&format=png&color=FFFFFF" alt="" /> :""}
            
              
            
            </button>
          </div>
          <div className='w-1/2 lg:h-full  lg:float-right'>
                <img className='lg:w-160 lg:h-160 w-70 lg:mt-30 pt-20 ml-25' src="https://themewagon.github.io/chefs-kitchen-nextjs-free/images/hero/banner-image.png" alt="" />
              </div>
            <div className='lg:w-[47%] w-[100%]  text-white lg:leading-20 h-full'>
            <h1 className='lg:text-[5rem] text-3xl lg:pt-70 lg:pl-20 font-bold pl-8    '>Cook anything with the experts</h1>
            <p className='text-center text-xl pt-5'>Cook with passion, serve with love.</p>
            <button  className=' bg-[#DF6853] font-bold rounded-4xl lg:h-16 lg:ml-35 ml-30 hover:cursor-pointer hover:bg-transparent hover:border-3 border-[#DF6853] hover:text-[#DF6853] lg:mt-10 lg:w-40 w-30 h-14 '><span className='relative lg:bottom-2'>Let's cook!</span></button>
            <button  className=' bg-[rgba(223,104,83,0.5)] text-[#DF6853]  hover:border-3 border-[#DF6853] hover:text-[#DF6853] hover:bg-transparent font-bold hover:cursor-pointer rounded-4xl lg:h-16 ml-5 mt-10 lg:w-40 w-30 h-14'><span className='relative lg:bottom-2'>Explore mow</span></button>
              </div>
              
        </div>
     </>
  )
}

export default Pg1