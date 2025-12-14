import React from 'react'
import Hero from '../components/Hero'
import Coursecard from '@/components/Coursecard'
import { Card } from '@/components/ui/card'
import { useNavigate } from 'react-router-dom'





function Home() {
  const navigate=useNavigate()
     const user=JSON.parse(sessionStorage.getItem("user")) 

  return (
    <div>

      <Hero />
      <div className='mt-8 p-8'>
        <h1 className='text-center text-gray-600 font-bold text-4xl mt-5'>Explore Courses</h1>
        <Coursecard  limit={4}/>
        <div className='flex items-center justify-center'>
                  <button onClick={()=>navigate(user?.role==="student"? '/courselist' : '/login' )}  className='text-xl text-blue-500 underline '>explore more</button>

        </div>
      </div>
      <div className='bg-gray-600  p-14 mt-8 mx-auto  '>
        <h1 className='text-center font-bold text-4xl text-gray-800'>Our Testimonials</h1>
        <div className=' p-14 mt-8 mx-auto  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          <Card className="shadow-lg  bg-white  ">
            <img src="https://www.greatplacetowork.in/wp-content/uploads/2025/03/Her-Voice-Her-Story-BB-25-1024x768.jpg" alt="" className='h-40 w-40 rounded-full object-cover mx-auto' />
            <div className='mt-2'>
              <p className='text-gray-600 p-6 font-bold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti alias soluta illum velit cumque consequatur sunt expedita mollitia dolorum</p>
            </div>

          </Card>
          <Card className="shadow-lg  bg-white  ">
            <img src="https://www.shutterstock.com/image-photo/black-woman-arms-crossed-standing-600nw-2254569139.jpg" alt="" className='h-40 w-40 rounded-full object-cover mx-auto'/>
            <div className='mt-2'>
              <p className='text-gray-600 p-6 font-bold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti alias soluta illum velit cumque consequatur sunt expedita mollitia dolorum</p>
            </div>

          </Card>
          <Card className="shadow-lg  bg-white  ">
            <img src="https://media.istockphoto.com/id/1445597021/photo/black-man-phone-and-social-media-in-city-reading-text-message-or-communication-on-social.jpg?s=612x612&w=0&k=20&c=B7pEc-0pgtUw33hz9P5-row1Go3YwwHacUJrE-lCNgA=" alt="" className='h-40 w-40 rounded-full object-cover mx-auto'/>
            <div className='mt-2 '>
              <p className='text-gray-600 p-6 font-bold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti alias soluta illum velit cumque consequatur sunt expedita mollitia dolorum</p>
            </div>

          </Card>
        </div>


      </div>




    </div>
  )
}

export default Home