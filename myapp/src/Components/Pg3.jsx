import React from 'react'

function Pg3() {
  return (
    <div>
         {/* pg3 */}
        <div className='h-[50rem]  w-[100%]  bg-[#000000]  lg:flex' id='recipe'>
            <div className='lg:w-[45%] lg:h-full'>
                <img className='lg:w-full w-80 lg:h-[90%] h-90 lg:ml-10 ml-20' src="https://themewagon.github.io/chefs-kitchen-nextjs-free/images/cook/cook.png" alt="" />
            </div>
            <div className='lg:w-[55%] w-[80%] h-full'>
                <h1 className='lg:tracking-[0.7rem] lg:text-[1.2rem] text-m text-[#DF6853] lg:pl-20 pl-45 lg-pb-0 pb-5 lg:pt-30'>COOK WITH US</h1>
                <h1 className='lg:text-[4rem] text-3xl text-white font-extrabold lg:leading-normal leading-10 lg:pl-19 pl-15'>Cooking together with the expert</h1>
                <p className='lg:h-25 h-40 lg:overflow-visible overflow-hidden lg:pl-20 pl-15 text-white lg:pt-0 pt-5 lg:pr-5'>Cooking is not just about mixing ingredients — it's about crafting an experience. Every dish tells a story of passion, patience, and precision. From the sizzling of spices to the final touch of garnish, each step is done with care to bring out authentic flavor and aroma. Good food doesn't just fill the stomach — it warms the soul and brings people together.</p><br/>
                <p className='lg:h-30 h-0 pl-15 lg:pl-20 lg:overflow-visible overflow-hidden lg:pb-0  text-white pr-5'>Making food is an art of care — not only in taste but in hygiene and health. Every ingredient is handled with freshness and cleanliness in mind. From sanitized tools to pure water and safe storage, our kitchen ensures that every bite is as safe as it is delicious. Because good food begins with clean hands and a pure heart.</p>
                <button className='lg:w-40 w-30 lg:h-15 h-12 text-white font-bold lg:mt-8 lg:ml-20 ml-40 rounded-4xl bg-[#DF6853] hover:bg-transparent hover:border-3 hover:cursor-pointer border-[rgb(223,104,83)]'>Learn More</button>
               <img className='lg:w-100 lg:h-100 w-0 h-0  relative left-100 bottom-20'  src="https://themewagon.github.io/chefs-kitchen-nextjs-free/images/cook/burger.png" alt="" />

            </div>
        </div>


    </div>
  )
}

export default Pg3