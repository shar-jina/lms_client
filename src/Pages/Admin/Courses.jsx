import { Button } from '@/components/ui/button'
import React, { useEffect, useState } from 'react'

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Link } from 'react-router-dom'
import { getcourseAPI } from '@/server/allAPI'
import { toast } from 'react-toastify'
import SERVER_URL from '@/server/server_url'









function Courses() {
  const [coursedata, setcoursedata] = useState([])
  console.log(coursedata);

  useEffect(() => {
    getcoursedata()

  }, [])

  const getcoursedata = async () => {
            const token = sessionStorage.getItem("token")

    if (token) {
      const reqheader = {
        "Content-Type": "application/json",
        "authorization": `Bearer ${token}`
      }
      try {
        const result = await getcourseAPI(reqheader)
        if (result.status == 200) {
          setcoursedata(result.data)
        }
        else {
          toast.warning(result.response.data)

        }


      }
      catch (err) {
        console.log(err);


      }
    }
  }
  return (
    <div className='pt-14 mt-5'>
      <div className='p-5'>
        <Link to={'/admin/create'}><Button className="font-bold p-3 bg-blue-500 text-white">Create Course</Button></Link>

      </div>
      <div className='p-5 m-5'>
        {coursedata.length > 0 ? <Table>
          <TableCaption>A list of your recent invoices.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="">Courses</TableHead>
              <TableHead >Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          {coursedata.map(course => (
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">
                  <div className='flex gap-2'>
                    <img className='w-[80px]' src={`${SERVER_URL}/uploads/${course.coursethumbnail}`} alt="" />
                    <h1>{course.coursetitle}</h1>
                  </div>
                </TableCell>
                <TableCell>${course.courseprice}</TableCell>
                <TableCell>
                  <Button className={course.ispublished ? "bg-green-400" : "bg-red-600"} >{course.ispublished ? "Published" : "Draft"}</Button>
                  {/* <Button className="text-white font-bold p-2 bg-red-600">Draft</Button> */}


                </TableCell>
                <TableCell className="text-right">
                  <Link to={`/admin/update/${course._id}`}><i class="fa-solid fa-pen-to-square"></i></Link>
                </TableCell>
              </TableRow>
            </TableBody>
          )

          )}
        </Table> :
          <div>
            <h1 className='text-black'>no courses added yet</h1>
          </div>
        }

      </div>

    </div>
  )
}

export default Courses