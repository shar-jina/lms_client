import React, { useContext, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Link, useNavigate } from 'react-router-dom'
import { registerAPI } from '@/server/allAPI'
import { toast } from 'react-toastify'








function Register() {
    const navigate=useNavigate()
    const[regdata,setregdata]=useState({name:"",email:"",password:""})
    console.log(regdata);
    

    const handleregister=async()=>{
        const{name,email,password}=regdata
        if(name && email && password){
            try{
                const result=await registerAPI(regdata)
                console.log(result);
                if(result.status==200){
                    toast.success(`Welcome ${result.data.name}... Please login for more`)
                    navigate('/login')
                    setregdata({name:"",email:"",password:""})

                }
                else{
                    if(result.status==406){
                        toast.warning(result.response.data)
                        setregdata({name:"",email:"",password:""})


                    }
                }
                

            }
            catch(err){
                console.log(err);
                

            }

        }
        else{
            toast.warning("enter the field completely")

        }

    }
  return (
    <div>
         <div className='bg-gray-200 min-h-screen flex items-center justify-center '>
            <div className='bg-white max-w-md shadow-lg p-8 rounded w-full '>
                <h1 className='text-gray-800 text-2xl text-center font-bold '> Create Your Account</h1>
                <p className='text-center mt-5'>welcome to the study platform</p>
                <div  className='mt-4'>
                    <Label >Full Name</Label>
                    <Input onChange={(e)=>setregdata({...regdata,name:e.target.value})}  placeholder="enter your Name" />
                </div>
                <div className='mt-4'>
                    <Label>Email</Label>
                    <Input type="email" onChange={(e)=>setregdata({...regdata,email:e.target.value})}  placeholder="enter your Email" />
                </div>
                <div className='mt-4'>
                    <Label>Password</Label>
                    <Input 
                    type="password"
                    onChange={(e)=>setregdata({...regdata,password:e.target.value})} 
                     placeholder="enter your Password" />
                </div>
                <div className='mt-4'>
                    <Button  onClick={handleregister} className=" bg-sky-600 w-full">Signup</Button>
                </div>
                <div className='mt-2'>
                    <h1  className='text-center'>Already have an account?<Link to={'/login'} className='text-blue-500 underline'>Log in</Link></h1>
                    
                </div>






            </div>
        </div>
    </div>
  )
}

export default Register