import Coursecard from '@/components/Coursecard'
import { Input } from '@/components/ui/input'
import React, { useState } from 'react'



function Courselist() {
   const [search, setSearch] = useState("")
  return (
    <div className='pt-14 bg-gray-100'>
      <div className='min-h-screen mx-auto py-10'>
        <div className='px-4'>
          <h1 className='text-center text-4xl font-bold text-gray-800 '>All Courses</h1>
          <p className='text-center text-gray-800 mt-3'>Explore our courses to boost your skills</p>
          <div className='m-5  '>
                      <Input className="mt-2 w-75 bg-white" placeholder="search course here"
                      value={search}
              onChange={(e) => setSearch(e.target.value)}
                      />

          </div>
        </div>
        <div className='mt-14'>
          <Coursecard search={search}/>
          
        </div>

      </div>
    </div>
  )
}

export default Courselist