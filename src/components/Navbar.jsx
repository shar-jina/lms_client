import React from 'react'
import { Button } from './ui/button'
import { Link, useNavigate, } from 'react-router-dom'



function Navbar() {
  const user=JSON.parse(sessionStorage.getItem("user")) 
  const navigate=useNavigate()
  const handlelogout=()=>{
    sessionStorage.clear()
    navigate('/')

  }
  return (
    <div>

        <div className='bg-gray-900 z-50 fixed w-full  top-0 p-6  '>
          <div className=' max-w-7xl mx-auto flex justify-between '>
              <h1 className='text-neutral-50 font-bold text-3xl'>EDUPORT</h1>

            <div  className='flex items-center justify-center text-white font-bold gap-7'>
              <Link to={'/'}><h3 className='text-neutral-50 font-bold '>HOME</h3></Link>
                <Link to={(user?.role==="student"? '/courselist' : '/login' )}><h3 className='text-neutral-50 font-bold '>COURSE</h3></Link>
{     user?.role=="admin"  &&     <Link to={'/admin'}><h3 className='text-neutral-50 font-bold '>ADMIN</h3></Link>
}

                {
                    !sessionStorage.getItem('token') ?
                        <div>
                          <Link to={'/login'}><Button className="bg-blue-600 hover:bg-blue-700 mr-3 font-bold">Login</Button></Link>
                          <Link to={'/register'}><Button className="bg-slate-700 hover:bg-slate-800 font-bold">SignUp</Button></Link>

                        </div>

                    :
                    
                      <div  className='flex items-center justify-center gap-2'>
                        <Link to={'/profile'}><Button><i className="fa-solid fa-circle-user w-10"></i></Button></Link>
                        <Button onClick={handlelogout} className="bg-blue-600 hover:bg-blue-700 font-bold" >Logout</Button>
                      </div>

                    
                }
                
            </div>
          </div>
        </div>

    </div>
  )
}

export default Navbar