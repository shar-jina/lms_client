import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { addlectureAPI, getcourselectureAPI } from '@/server/allAPI'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Editlecture from './Editlecture'










function Createlecture() {
  const[addlecture,setaddlecture]=useState({lecturetitle:""})
  const[getlecture,setgetlecture]=useState([])
  console.log(addlecture);
  const {courseid} =useParams()
  const navigate=useNavigate()
  const handleadd=async()=>{
      const{lecturetitle}=addlecture
       const token = sessionStorage.getItem("token")
        if (token) {
                    const reqheader = {
                        "content-type": "application/json",
                        "authorization": `Bearer ${token}`
                    }
                    try{
                        const result=await addlectureAPI(courseid,addlecture,reqheader)
                        console.log(result);
                        if(result.status==200){
                          setaddlecture({lecturetitle:""})
                          handlegetlecture()
                         
                        }
                      
                        
    
                    }
                    catch(err){
                        console.log(err);
                        
    
                    }
                }
     

     
    
  }
  useEffect(() => {
   handlegetlecture()
    
   
  }, [])
  const handlegetlecture=async()=>{
             const token = sessionStorage.getItem("token")

        if (token) {
            const reqheader = {
                "Content-Type": "application/json",
                "authorization": `Bearer ${token}`
            }

    
     try{
      
      const result=await getcourselectureAPI(courseid,reqheader) 
      if(result.status==200){
        setgetlecture(result.data.lecture)
        
        
      }
      
    
    }
     catch(err){
         console.log(err);
     }
    }
  }
  

  
  return (
    <div className='mt-14 p-8 bg-gray-200 min-h-full'>
      <h1 className=' text-gray-600 font-bold text-xl'>Lets Add <span className='text-gray-400'>Lecture Here</span></h1>
      <p className='mt-2'>Please add the lecture of the uploaded courses!</p>
      <div  className='mt-8'>
        <h1 className='font-bold'>Title</h1>
        <Input onChange={(e)=>setaddlecture({lecturetitle:e.target.value})} value={addlecture.lecturetitle} className="mt-2 bg-white" type="text" placeholder="enter the title"/>
        <div className='mt-5'>
          <Button onClick={()=>navigate(`/admin/update/${courseid}`)}  className="font-bold bg-white text-garay-800">Back to Course</Button>
          <Button onClick={handleadd} className="font-bold bg-gray-800 text-white ms-2">Create Lecture</Button>

        </div>


  
      </div>
      <div className='mt-5'>
        {
        getlecture.map((lecture,index)=>(
                <div className='bg-white flex items-center justify-between p-3 rounded mt-2'>
          <h1 className='font-bold'><span>Lecture {index+1}:</span> {lecture.lecturetitle}</h1>
          <div>
        
            <Link to={`/admin/update/${courseid}/lecture/${lecture._id}`}state={lecture}> <i class="fa-solid fa-pen-to-square"></i></Link>
            

          </div>

        </div>
        )
     
        )
       }

      </div>

    </div>
  )
}

export default Createlecture