import { Button } from '@/components/ui/button'
import React from 'react'
import { Link, useParams } from 'react-router-dom'
import Coursetab from '../Admin/Coursetab'





function Updatecourse() {
  const{courseid}=useParams()
  
  return (
    <div className='min-h-screen pt-14'>
        <div className='flex item-center justify-between m-5'>
            <h1 className='text-xl font-bold'>Add details information about Course</h1>
            <Link to={`/admin/update/${courseid}/lecture`}><Button>Go to lecture Page</Button></Link>
        </div>
        <div>
            <Coursetab/>
        </div>

    </div>
  )
}

export default Updatecourse