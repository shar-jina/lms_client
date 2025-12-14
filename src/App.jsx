
import { Button } from './components/ui/button'
import { Route, useLocation } from 'react-router-dom'
import { Routes } from 'react-router-dom'


import Home from './Pages/Home'
import Navbar from './components/Navbar'
import Login from './Pages/Login'
import Register from './Pages/Register'
import Courselist from './Pages/Courselist'
import Footer from './components/Footer'
import Profile from './Pages/Profile'
import Admin from './Pages/Admin/Admin'
import Dashboard from './Pages/Admin/Dashboard'
import Courses from './Pages/Admin/Courses'
import Createcourse from './Pages/Admin/Createcourse'
import Updatecourse from './Pages/Admin/Updatecourse'
import { ToastContainer } from 'react-toastify'
import Createlecture from './Pages/Admin/Createlecture'
import Editlecture from './Pages/Admin/Editlecture'
import Coursedetail from './Pages/Coursedetail'
import Entroll from './Pages/Entroll'














function App() {
  const location=useLocation()
  const isAdminroute=location.pathname.startsWith("/admin")
  const isloginroute=location.pathname.startsWith("/login")
  const isregisterroute=location.pathname.startsWith("/register")




  return (
    <>
       <ToastContainer
position="bottom-right"
autoClose={5000}

theme="light"
/>

    <Navbar/>
    <div className='pt-7'>
          <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/courselist' element={<Courselist/>}/>
      <Route path='/Profile' element={<Profile/>}/>
      <Route path='/usercourses/:courseid' element={<Coursedetail/>}/>
      <Route path='/enroll/:courseid' element={<Entroll/>}/>



      <Route path='/admin' element={<Admin/>}>
        <Route index element={<Dashboard/>}/>

        <Route path='dashboard' element={<Dashboard/>}/>
        <Route path='courses' element={<Courses/>}/>
        <Route path='create' element={<Createcourse/>}/>
        <Route path='update/:courseid' element={<Updatecourse/>}/>
         <Route path='update/:courseid/lecture' element={<Createlecture/>}/>
        <Route path='update/:courseid/lecture/:lectureid' element={<Editlecture/>}/>






      </Route>


      





    </Routes>
    </div>
    {!isAdminroute && !isloginroute && ! isregisterroute &&<Footer/>}

    </>
  )
}

export default App
