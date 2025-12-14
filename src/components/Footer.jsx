import React from 'react'

function Footer() {
  return (
    <div>
        <div className='bg-gray-200 p-14 '>
            <div className='grid grid-cols-1 md:grid-cols-4 mx-auto  gap-10 p-14'>
                <div className='text-gray-800 grid md:col-span-2 '>
                <h1 className='text-4xl font-bold'>EDUPORT</h1>
                <p className='mt-3 '>EduPort is a modern Learning Management System designed to make education accessible for everyone. Explore interactive courses, track your progress, and learn new skills from expert instructors anytime, anywhere.</p>

                </div>
                <div className='md:col-span-2 w-full text-gray-800 p-14 flex gap-10 ml-[200px]'>
                <div className=''>
                    <h1 className='text-xl font-bold mb-4'>About</h1>
                    <div>
                    <h3>Our Story</h3>
                    <h3>Services</h3>
                    <h3>Carear</h3>
                    </div>
                 

                </div>
                <div className=''>
                    <h1 className='text-xl font-bold mb-4'>Quik Link</h1>
                    <div>
                    <h3>Courses</h3>
                    <h3>Support</h3>
                    <h3>Contact</h3>
                    </div>
                 

                </div>
                


                </div>


            </div>
              <div className="border-t border-gray-300 mt-10 pt-4 text-center text-gray-600">
        © {new Date().getFullYear()} EduPort. All rights reserved.
      </div>

        </div>
    </div>
  )
}

export default Footer