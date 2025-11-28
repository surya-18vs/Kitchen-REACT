import React from 'react'

function Top({func,func2,btn,click,setclick,visible}) {
  return (
     <div>
        {/* top  */}
        <div className='lg:flex'>
           
               {click ?  <ul className='lg:hidden rounded-tr-[20rem] h-[45rem] block bg-[#DF6751] pt-30 text-center gap-0 text-white' id="nav" >
                   <li className='text-white text-xl relative left-50 bottom-20'><button className='hover:cursor-pointer' onClick={visible}>X</button></li>
                    <li className='text-4xl pt-0 font-extrabold '><a className='hover:underline' href="#home">Home</a></li>
                    <li className='text-4xl pt-12 font-extrabold'><a className='hover:underline' href="#about">About Us</a></li>
                    <li className='text-4xl pt-12 font-extrabold'><a className='hover:underline' href="#recipe">Recipe</a></li>
                    <li className='text-4xl pt-12 font-extrabold'><a className='hover:underline' href="#gallery">Gallery</a></li>
                    <li className='text-4xl pt-12 hover:cursor-pointer font-extrabold'><span className='hover:underline' title="9551177956">Contact Us</span></li>
                    
                </ul> :""}
            
        <div className='fixed z-50  w-full h-[7rem] bg-[#374151] lg:flex hidden lg:flex-row flex-col '>
            <img className='rounded-[50%] w-15 h-15 mt-7 ml-22 mr-2' src="https://png.pngtree.com/element_our/png/20180918/chef-cooking-fried-chicken-and-delicious-sign-png_103460.jpg" alt="" />
            <h1 className='font-bold text-white pt-10 text-3xl'>Chef's Kitchen</h1>
            <div className='flex pl-30 '>
                <div className='text-white mt-12 mr-15  hover:cursor-pointer'>
                    <a href="#">Home</a>
                    </div>
                <div className='text-white mt-12 mr-15  hover:cursor-pointer'> 
                    <a href="#about">
                        About Us
                    </a>
                    
                    </div>
                <div className='text-white mt-12 mr-15  hover:cursor-pointer'> 
                    <a href="#recipe">
                        Recipe
                    </a>
                    
                    </div>
                <div className='text-white mt-12 mr-15  hover:cursor-pointer'>
                    <a href="#gallery">
                        Gallery
                    </a>
                    
                    </div>
                <img  className="w-5 h-6 mt-12 mr-1" src="https://img.icons8.com/?size=100&id=9730&format=png&color=FD7E14" alt="" />
                <div className='text-white mt-12 font-bold hover:cursor-pointer'> +91-9551177956</div>
                
                <button className='w-25 h-13 rounded-4xl bg-[#DF6853] text-white hover:bg-transparent hover:text-[#dc8171] hover:border-2 border-[#DF6853] hover:cursor-pointer font-bold mt-8 ml-15' onClick={func}>Sign In
                    
                    
                    
                </button>
                <button className='w-25 h-13 rounded-4xl bg-[rgba(223,104,83,0.4)] mt-8 ml-4 font-bold hover:border-2 border-[#DF6853] hover:bg-transparent hover:cursor-pointer text-[#e1725f]' onClick={func2}>Sign Up</button>
            </div>
            </div>


            
        </div>
  </div>
  )
}

export default Top