import React from 'react'

function Pg5() {
  return (
    <div>

        <div className='w-[100%] lg:h-[135rem]  h-[151rem] bg-black ' id="gallery">
            <h1 className='text-center tracking-[0.7rem] text-[#DF6853] pt-20'>OUR GALLERY</h1>
            <h1 className='lg:text-[3rem] text-2xl font-bold text-center text-white pb-10'>Gallery of our cooked foods.</h1>
            <div className='h-[100rem] bg-black lg:w-350 w-100 lg:grid lg:grid-rows-4 lg:grid-cols-2 lg:gap-y-20'>

                <div className="ml-10 w-100 h-120 lg:w-150 lg:h-200  lg:ml-25 mt-0 rounded-4xl lg:row-span-2 bg-cover bg-[url('https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGZvb2R8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900')]">

                  </div>


                <div className='lg:w-150 lg:h-100 w-100 h-70 bg-cover lg:mt-0 rounded-4xl bg:ml-0 ml-10  mt-5 bg-[url("https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Zm9vZHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=900")]  '>
                </div>

                <div className='lg:w-150 w-100 h-120 lg:h-200 bg-cover  rounded-4xl lg:ml-10 ml-10 lg:mt-0 mt-5  row-span-2 bg-[url("https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Zm9vZHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=900")] '>
                </div>

                <div className='lg:w-150 w-100 lg:h-100 h-70 bg-cover  rounded-4xl  ml-10 lg:mt-0 mt-5 lg:ml-25 bg-[url("https://plus.unsplash.com/premium_photo-1670601440146-3b33dfcd7e17?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Zm9vZHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=900")]'>

                </div>




                <div className='lg:w-300 lg:h-100 w-110 h-100 lg:ml-20 ml-5 mt-30 col-span-2 bg-[#df6853] rounded-tr-[15rem] rounded-4xl  border-2 border-black'>
                <img className='lg:w-120 lg:h-120 w-0 h-0 relative bottom-30 left-10  float-end ' src="https://themewagon.github.io/chefs-kitchen-nextjs-free/images/Newsletter/soup.svg" alt="" />

                   <div className='w-1/2   h-full'>
                    <h1 className='text-white text-l lg:ml-30 ml-10 mt-12'>NEWSLETTER</h1>
                    <h1 className='lg:text-[3rem] text-4xl font-bold text-white mt-0 lg:ml-30 ml-10'>Subscribe our newsletter.</h1>
                   
                    <input className='outline-0 pl-10 lg:pr-10 lg:w-110 w-90 pt-7 pb-7 rounded-[3rem]  lg:ml-28 ml-4 mt-14 lg:mt-10 text-[rgb(173,173,173)] bg-[rgb(58,58,58)]' type="email" name="" id="" placeholder='@ enter your email address'/>
                   <div className='w-20 h-20 bg-[rgb(58,58,58)] rounded-br-[3rem] rounded-tr-[3rem] float-right relative lg:bottom-20 lg:right-10 lg:left-0 left-50 bottom-20  '>
                    <button className='hover:scale-110 hover:cursor-pointer bg-[rgb(0,0,0)] pl-2 pr-2 pt-2 pb-0 rounded-[50%] relative top-4  text-3xl text-white'><span className='relative bottom-1'>→</span></button>
                   </div>
                   </div>
                   <h1 className='text-[rgb(90,90,90)] overflow-hidden lg:ml-10 w-[100%] pt-10 pb-10'>________________________________________________________________________________________________________________________________________________________________</h1>
                </div>
           </div>
           

    </div>
    <div className='w-[100%] h-50 bg-black'>
                        <h1 className='text-[rgb(144,144,144)] lg:pl-20 lg:pt-15'><span className='lg:pr-20 lg:pt-0 pt-20 lg:pl-0 pl-10'>@2025 - Chef's kitchen. Distributed By <span className='hover:text-[#df6853] cursor-pointer'>MyWebsite</span> and  <span className='lg:pl-0 pl-40'>Developed by </span><span className='text-[#df6853] cursor-pointer'><u>Surya S</u></span></span> <span className='lg:pl-80 lg:pr-4 hover:text-[#df6853] pl-29 pr-3 hover:cursor-pointer lg:sticky relative top-10 mt-10'>Privacy Policy</span><span className='lg:sticky relative top-10'>| </span><span className='lg:pl-2 pl-2 lg:sticky relative top-10 lg:pr-4 hover:text-[#df6853] hover:cursor-pointer'>Terms and conditions</span></h1>

</div>
    </div>
  )
}

export default Pg5