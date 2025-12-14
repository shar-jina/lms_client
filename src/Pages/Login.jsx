import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { loginAPI } from '@/server/allAPI'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'









function Login() {

    const[logindata,setlogindata]=useState({email:"",password:""})
    console.log(logindata);
    const navigate=useNavigate()
    
    const handlelogin=async()=>{
        const{email,password}=logindata
        if(email && password){
            try{
                const result=await loginAPI(logindata)
                console.log(result);
                if(result.status==200){
                    sessionStorage.setItem("user",JSON.stringify(result.data.user))
                    sessionStorage.setItem("token",result.data.token)
                   
                    if(result.data.user.role=='student'){
                        navigate('/')
                        toast.success(`Welcome ${result.data.user.name}`)


                    }
                     if(result.data.user.role=='admin'){
                        navigate('/admin')
                        toast.success(`Welcome ${result.data.user.name}`)

                    }
                    setlogindata({email:"",password:""})

                }
                else{
                    if(result.status==404){
                        toast.warning(result.response.data)
                        setlogindata({email:"",password:""})

                    }
                }

                

            }
            catch(err){
                console.log(err);
                

            }

        }
        else{
            toast.warning("enter the feild completely")

        }

    }


    return (
        <div className='bg-gray-200 min-h-screen flex items-center justify-center '>
            <div className='bg-white max-w-md shadow-lg p-8 rounded w-full '>
                <h1 className='text-gray-800 text-2xl text-center font-bold '>Welcome Back</h1>
                <p className='text-center mt-5'>Please login to you account</p>
               
                <div className='mt-4'>
                    <Label>Email</Label>
                    <Input type="email"  onChange={(e)=>setlogindata({...logindata,email:e.target.value})}  placeholder="enter your Email" />
                </div>
                <div className='mt-4'>
                    <Label>Password</Label>
                    <Input type="password" onChange={(e)=>setlogindata({...logindata,password:e.target.value})} placeholder="enter your Password" />
                </div>
                <div className='mt-4'>
                    <Button  onClick={handlelogin} className=" bg-sky-600 w-full">Login</Button>
                </div>
                <div  className='mt-4 flex items-center'>
                    <hr className='flex-grow border-grey-200'/>
                    <span className='mx-3'>OR</span>
                    <hr className='flex-grow border-grey-200'/>

                    
                </div>
                <div className='text-center mt-4'> 
                    <p>Don't have an account yet?<Link to={'/register'} className='text-sky-500 underline'>Sign up</Link></p>

                </div>






            </div>
        </div>
    )
}

export default Login