import React from 'react'

function Login({btn,btn2}) {
  return (
    <div className={btn ? 'absolute w-full bg-[#374151] hidden lg:flex justify-center items-center ' : 'w-full bg-[#374151] h-210 flex justify-center items-center '} id='login'>
   <div className='w-[30rem] bg-[#DF6853]   h-[35rem] rounded-4xl '>
        <h1 className='pt-5 text-center mt-20 font-bold text-5xl text-white'>Login</h1>
        <input className='pl-5 w-80 border-3 text-[#374151] font-bold border-[#374151] pt-3 pb-3 ml-20 mt-15 bg-gray-300 outline-0 rounded-4xl' type="text" name="" id="" placeholder='Enter Email address' />
        <input className='pl-5 w-80 pt-3 border-3 text-[#374151] font-bold border-[#374151] pb-3 ml-20 mt-10 bg-gray-300 outline-0 rounded-4xl' type="password" name="" id="" placeholder='Enter Password' />
        <button className='px-10 py-3 rounded-4xl active:bg-[#374151] active:text-[#DF6853] mt-10 ml-45 bg-transparent border-4 text-[#374151] font-bold border-[#374151]'>Login</button>
    </div> 
  
     
    </div>
   

  )
}

export default Login