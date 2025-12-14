import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { getcourseAPI } from '@/server/allAPI'
import React, { useEffect, useState } from 'react'






function Dashboard() {
    const [student, setstudent] = useState(0)
    const [price, setprice] = useState(0)
    const [purchased, setpurchased] = useState(0)
    const[user,setuser]=useState({})
    console.log(user);
    


    console.log(student);
    console.log(price);
    console.log(purchased);
        useEffect(() => {
        
          if (sessionStorage.getItem("user")) {
            const userdetails = JSON.parse(sessionStorage.getItem("user"))
            setuser(userdetails)
            
            
     }
   
     
    }, [])


    const getcoursedetail = async () => {
                const token = sessionStorage.getItem("token")

        if (token) {
            const reqheader = {
                "Content-Type": "application/json",
                "authorization": `Bearer ${token}`
            }

            try {
                const result = await getcourseAPI(reqheader)
                const totalstudent = result.data.reduce(
                    (acc, course) => acc + (course.entrolledstudents?.length || 0),
                    0
                )
                 const totalpurchased = result.data.filter(
                    course =>Array.isArray(course.entrolledstudents) &&  course.entrolledstudents?.length>0
                    
                ).length
                const totalprice = result.data.reduce(
                    (acc, course) => acc + (parseFloat(course.courseprice?.replace(/[^0-9.]/g, '')) || 0),
                    0
                )
                setstudent(totalstudent)
                setprice(totalprice)
                setpurchased(totalpurchased)

            }
            catch (err) {
                console.log(err);

            }
        }
    }
    useEffect(() => {
        getcoursedetail()


    }, [])

    


    return (
        <div className='p-14 mt-5'>
            <div className='w-full bg-blue-500 p-6 rounded'>
                <h1 className='text-xl font-bold text-white mt-2'>Welcome Back {user.name} </h1>
                <Button className="bg-white font-bold mt-3 text-blue-500">Browsw new Course</Button>


            </div>
            <div className='pt-8 px-8'>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
                    <Card className="shadow-lg bg-white" >
                        <div className='text-center'>
                            <h2 className='font-bold'>{student}</h2>
                            <p className='mt-3'>Total Student Entrolled</p>

                        </div>


                    </Card>
                    <Card className="shadow-lg bg-white" >
                        <div className='text-center'>
                            <h2 className='font-bold'>${price}</h2>
                            <p className='mt-3'>Total Earning</p>

                        </div>


                    </Card>
                    {/* <Card className="shadow-lg bg-white" >
                    <div className='text-center'>
                        <h2 className='font-bold'>3</h2>
                        <p className='mt-3'>Pending Quiz</p>

                    </div>


                </Card> */}
                    <Card className="shadow-lg bg-white" >
                        <div className='text-center'>
                            <h2 className='font-bold'>{purchased}</h2>
                            <p className='mt-3'>Purchased Course</p>

                        </div>


                    </Card>


                </div>


            </div>
            {/* <div className='pt-8 px-8'>
            <div className='grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                  <Card className="shadow-lg bg-white " >
                    <div className=''>
                        <h2 className='font-bold ms-3'>Course 2</h2>
                        <div className='p-4'>
                            <div className='w-full rounded bg-gray-200 h-2'>
                            <div className='rounded bg-blue-500 h-2 ' style={{width:'60%'}}>
                               

                            </div>

                        </div>
                        </div>
                         <div className='p-3'>
                            <Button className="mt-3 bg-blue-500 font-bold text-white w-full ">View Details</Button>

                        </div>
                        

                    </div>


                </Card>
                <Card className="shadow-lg bg-white " >
                    <div className=''>
                        <h2 className='font-bold ms-3'>Course 2</h2>
                         <div className='p-4'>
                            <div className='w-full rounded bg-gray-200 h-2'>
                            <div className='rounded bg-blue-500 h-2 ' style={{width:'60%'}}>
                               

                            </div>

                        </div>
                        </div>
                        <div className='p-3'>
                            <Button className="mt-3 bg-blue-500 font-bold text-white w-full ">View Details</Button>

                        </div>

                    </div>


                </Card>
                 <Card className="shadow-lg bg-white " >
                    <div className=''>
                        <h2 className='font-bold ms-3'>Course 3</h2>
                         <div className='p-4'>
                            <div className='w-full rounded bg-gray-200 h-2'>
                            <div className='rounded bg-blue-500 h-2 ' style={{width:'60%'}}>
                               

                            </div>

                        </div>
                        </div>
                         <div className='p-3'>
                            <Button className="mt-3 bg-blue-500 font-bold text-white w-full ">View Details</Button>

                        </div>

                    </div>


                </Card>
         
               

            </div>
         

        </div> */}

            {/* <div className='pt-8 mx-5'>
            <h1 className='text-xl font-bold'>Upcomimg Headline</h1>
            <div className=' w-full rounded shadow-lg bg-white mt-4'>
                <div className='p-4 flex align-center justify-between'>
                    <h1>Assignment</h1>
                    <p>Date</p>


                </div>


            </div>
            <div className=' w-full rounded shadow-lg bg-white mt-4'>
                <div className='p-4 flex align-center justify-between'>
                    <h1>Quiz</h1>
                    <p>Date</p>


                </div>


            </div>


        </div> */}





        </div>
    )
}

export default Dashboard