import { Input } from '@/components/ui/input'
import { Label } from '@radix-ui/react-label'

import React, { useState } from 'react'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Button } from '@/components/ui/button'
import { createcourseAPI } from '@/server/allAPI'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'





function Createcourse() {
    const[course,setcourse]=useState({coursetitle:"",category:""})
    console.log(course);
    const navigate=useNavigate()
    const handleupload=async()=>{
        const{coursetitle,category}=course
        if(coursetitle && category){
             const token = sessionStorage.getItem("token")
            if (token) {
                const reqheader = {
                    "content-type": "application/json",
                    "authorization": `Bearer ${token}`
                }
                try{
                    const result=await createcourseAPI(course,reqheader)
                    console.log(result);
                    if(result.status==200){

                        navigate('/admin/courses')
                        toast.success("course added successfully")
                    }
                    

                }
                catch(err){
                    console.log(err);
                    

                }

        }
       
    }
}



    
    return (
        <div className='min-h-screen pt-14 bg-gray-200'>
            <div className='pt-5 m-5'>
                <h1 className='text-gray-800 text-2xl font-bold'>Add Course</h1>
                <p className='mt-2 '>    Fill in the details below to create a new course.</p>
            </div>
            <div  className='m-5'>
                <Label>Title</Label>
                <Input onChange={(e)=>setcourse({...course,coursetitle:e.target.value})}   className="w-full rounded bg-white " placeholder="enter the course title" />
            </div>
            <div className='m-5'>
                <Select onValueChange={(value)=>setcourse({...course,category:value})}>
                    <SelectTrigger className="bg-white w-[180px]">
                        <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Web Development">Web Development</SelectItem>
                        <SelectItem value="Mobile Development">Mobile Development</SelectItem>
                        <SelectItem value="Programming Languages">Programming Languages</SelectItem>
                        <SelectItem value="Data & AI">Data & AI</SelectItem>
                        <SelectItem value="Cyber Security">Cyber Security</SelectItem>
                        <SelectItem value="UI/UX">UI/UX</SelectItem>
                        <SelectItem value="Cloud & DevOps">Cloud & DevOps</SelectItem>
                        <SelectItem value="Special Courses">Special Courses</SelectItem>





                    </SelectContent>
                </Select>

            </div>
            <div className='flex gap-2 m-5'>
                <Button onClick={()=>navigate('/admin/courses')} className="text-black bg-white">Cancel</Button>
                <Button onClick={handleupload} className='text-white bg-blue-500'>Create</Button>

            </div>

        </div>
    )
}

export default Createcourse