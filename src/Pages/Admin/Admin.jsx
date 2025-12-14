import { Button } from '@/components/ui/button'
import React from 'react'
import { Link, Outlet } from 'react-router-dom'


function Admin() {
  return (
    <div className='flex min-h-screen bg-gray-200 '>
        <div className='flex w-64 pt-15 mt-14 flex-col gap-5 bg-gray-700'>
            <Link to={'dashboard'}><Button className='ms-5 w-50 text-white p-2 '>Dashboard</Button></Link>
            <Link to={'courses'}><Button className='ms-5 w-50 text-white p-2'>Courses</Button></Link>


        </div>
        <div className='flex-1'>
            <Outlet/>
        </div>

    </div>
  )
}

export default Admin