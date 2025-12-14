import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@radix-ui/react-label'
import React, { useEffect, useState } from 'react'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { editcourseAPI, getonecourseAPI, ispublishedAPI, removecourseAPI } from '@/server/allAPI'
import { useNavigate, useParams } from 'react-router-dom'
import SERVER_URL from '@/server/server_url'
import { toast } from 'react-toastify'









function Coursetab() {
  const [getonedata, setgetonedata] = useState("")
  console.log(getonedata);
  const [existingimg, setexistingimg] = useState("")
  const[ispublished,setispublished]=useState(false)

  const [editdata, seteditdata] = useState({
    coursetitle: "",
    subtitle: "",
    description: "",
    category: "",
    courselevel: "",
    courseprice: "",
    coursethumbnail: ""
  })
  console.log(editdata);

  const [preview, setpreview] = useState("")

  const { courseid } = useParams()
  console.log(courseid);
  const navigate=useNavigate()

  useEffect(() => {
    getonecoursebyid()
  }, [])
  useEffect(() => {
    if (getonedata) {
      seteditdata({ coursetitle: getonedata?.coursetitle, subtitle: getonedata?.subtitle, description: getonedata?.description, category: getonedata?.category, courselevel: getonedata?.courselevel, courseprice: getonedata?.courseprice, coursethumbnail: getonedata?.coursethumbnail })
      setexistingimg(getonedata.coursethumbnail)

    }

  }, [getonedata])

  useEffect(() => {
    if (editdata.coursethumbnail && editdata.coursethumbnail instanceof File) {
      setpreview(URL.createObjectURL(editdata.coursethumbnail))

    }



  }, [editdata.coursethumbnail])
  useEffect(() => {
    if(getonedata){
      setispublished(getonedata.ispublished)
    }
   
  }, [getonedata])
  



  const getonecoursebyid = async () => {
      const token = sessionStorage.getItem("token");
    if (token) {
      const reqheader = {
        "Content-Type": "application/json",
        "authorization": `Bearer ${token}`
      };
    try {
      const result = await getonecourseAPI(courseid)
      if (result.status == 200) {
        setgetonedata(result.data)

      }


    }
    catch (err) {
      console.log(err);


    }
  }
  }
  const togglepublished=async()=>{
    try{
      const result=await ispublishedAPI(courseid)
       if(result.status==200){
        setispublished(prev => !prev);
      toast.success(ispublished ? "Unpublished" : "Published");
       }
      

    }
    catch(err){
      console.log(err);
      

    }
  }



  const handleupdate=async()=>{
    const{coursetitle,subtitle,description,category,courselevel,courseprice,coursethumbnail}=editdata
       if (coursetitle && subtitle && description && category && courselevel &&courseprice ) {
                const reqbody = new FormData()
                reqbody.append("coursetitle",coursetitle )
                reqbody.append("subtitle", subtitle)
                reqbody.append("description", description)
                reqbody.append("category", category)
                reqbody.append("courselevel", courselevel)
                reqbody.append("courseprice", courseprice)
                 if (editdata.coursethumbnail instanceof File) {
    reqbody.append("coursethumbnail", editdata.coursethumbnail);
  }


                // preview ? reqbody.append("coursethumbnail", coursethumbnail) : reqbody.append("coursethumbnail", existingimg)
             
                const token = sessionStorage.getItem("token")
                if (token) {
                    const reqheader = {
                        // "content-type": preview?"multipart/form-data":"application/json",
                        "authorization": `Bearer ${token}`
                    }
                    try{
                        const result=await editcourseAPI(courseid,reqbody,reqheader)
                        console.log(result);
                        if(result.status==200){
                          navigate(`/admin/update/${courseid}/lecture`)
                          toast.success("course upload")

    
    
                        }
                        
    
                    }
                    catch(err){
                        console.log(err);
                        
    
                    }
                }
    
    
    
    
    
            }

  }
  const handledelete=async()=>{
      const token = sessionStorage.getItem("token")
                if (token) {
                    const reqheader = {
                        // "content-type": preview?"multipart/form-data":"application/json",
                        "authorization": `Bearer ${token}`
                    }
                    try{
                      const result=await removecourseAPI(courseid,reqheader)
                      if(result.status==200){
                        navigate('/admin/courses')
                        toast.success("course removed successfully")
                      }
                      
                      

                    }
                    catch(err){
                      console.log(err);
                      

                    }
                  }
    
  }

  return (
    <div className='m-5 shadow-lg bg-white rounded p-5'>
      <div className='flex items-center justify-between m-5'>
        <h2 className='text-xl font-bold'>Basics details of the course</h2>
        <div>
          <Button onClick={togglepublished} className="text-white ">{ispublished? "Unpublish" : "Publish"}</Button>
          <Button onClick={handledelete} className="bg-red-500 text-white ms-2">Remove Course</Button>
        </div>
      </div>
      <div className='m-3'>
        <div className='mt-2'>
          <Label>Title</Label>
          <Input value={editdata.coursetitle} onChange={(e) => seteditdata({ ...editdata, coursetitle: e.target.value })} placeholder="title heading" />
        </div>
        <div className='mt-2'>
          <Label>Subtitle</Label>
          <Input value={editdata.subtitle} onChange={(e) => seteditdata({ ...editdata, subtitle: e.target.value })} placeholder="title heading" />
        </div>
        <div className='mt-2'>
          <Label>Discription</Label>
          <Input value={editdata.description} onChange={(e) => seteditdata({ ...editdata, description: e.target.value })} placeholder="about title" />
        </div>
        <div className='flex gap-5'>
          <div className='m-5'>
            <Select value={editdata.category} onValueChange={(value) => seteditdata({ ...editdata, category: value })} >
              <h1 className='mb-2'>Category</h1>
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
          <div className='m-5'>
            <Select value={editdata.courselevel} onValueChange={(value) => seteditdata({ ...editdata, courselevel: value })} >
              <h1 className='mb-2'>Course level</h1>

              <SelectTrigger className="bg-white w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Beginner">Beginner</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Advanced">Advanced</SelectItem>





              </SelectContent>
            </Select>

          </div>
          <div className='m-5'>
            <div className='mt-2'>
              <Label>price</Label>
              <Input
                value={editdata.courseprice}
                type="Number"
                onChange={(e) => seteditdata({ ...editdata, courseprice: e.target.value })} placeholder="price" />
            </div>

          </div>

        </div>
        <div className='mt-2'>
          <h5 className=' mt-2'>Choose thumbnail</h5>
          <Input
            onChange={(e) => seteditdata({ ...editdata, coursethumbnail: e.target.files[0] })}

            className="mt-2" type="file" />

        </div>
        <div>
          {/* {
              existingimg==""?
              <img src={preview ? preview :""} alt="" />
              :
              <img src={preview?preview :`${SERVER_URL}/uploads/${existingimg}`} alt="" />

             } */}
          <img
            src={
              editdata.coursethumbnail instanceof File
                ? URL.createObjectURL(editdata.coursethumbnail)  // new file preview
                : existingimg
                  ? `${SERVER_URL}/uploads/${existingimg}`       // existing server image
                  : ""
            }
            alt=""
            className=''
          />
        </div>
        <div className='mt-2'>
          <Button className="bg-gray-200 text-black  ">Cancel</Button>
          <Button onClick={handleupdate} className=" text-white ms-2">Submit</Button>


        </div>

      </div>


    </div>
  )
}

export default Coursetab