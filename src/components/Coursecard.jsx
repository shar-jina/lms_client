import React, { useEffect, useState } from 'react'
import { Card } from './ui/card'
import { Button } from './ui/button'
import { getpublishcourseAPI } from '@/server/allAPI'
import SERVER_URL from '@/server/server_url'
import { useNavigate } from 'react-router-dom'




function Coursecard({ search="" , limit }) {
  const navigate=useNavigate()
  const[publish,setpublish]=useState([])
  console.log(publish);
   const user=JSON.parse(sessionStorage.getItem("user")) 

  
  useEffect(() => {
    getpublish()

    
  }, [])
  const getpublish=async()=>{
    try{
      const result=await getpublishcourseAPI()
      if(result.status==200){
        setpublish(result.data)
      }
      
      

    }
    catch(err){
      console.log(err);
      

    }

  }
    const filteredCourses = publish.filter(course =>
    course.coursetitle.toLowerCase().includes(search.toLowerCase())

  )
  const shownCourses = limit ? filteredCourses.slice(0, limit) : filteredCourses
  


  return (
    <div  className=''>
       <div className=' p-14 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4  gap-6'>
        {shownCourses.length>0 ?
       (shownCourses.map(course=>(
        <Card className="bg-white shadow-lg">
            <img src={`${SERVER_URL}/uploads/${course.coursethumbnail}`} alt=""  className='w-full h-48 object-over'/>
            <div className='p-6'>
                <h2 className='text-xl font-semibold text-gray-800 mt-3'>{course.coursetitle}</h2>
                <p className='text-gray-600 mt-3'>{course.subtitle}</p>
             
                  <Button  onClick={()=>navigate(user?.role==="student"?`/usercourses/${course._id}`:'/login')} className=" mt-2">Learn More</Button>

            </div>

        </Card>
       )) )
        :
        <div>
          <h1>no courese uploaded</h1>
        </div>
        }
       </div>
       
    </div>
  )
}

export default Coursecard