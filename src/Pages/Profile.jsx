import { Button } from '@/components/ui/button'
import React, { useEffect, useState } from 'react'
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import SERVER_URL from '@/server/server_url'
import { updateprofileAPI } from '@/server/allAPI'









function Profile() {
    const [userdetails, setuserdetails] = useState({ name: "", email: "", password: "", description: "", role: "", photo: "" })
    const [existingimg, setexistingimg] = useState("")
    const [preview, setpreview] = useState("")
    const[isopen,setisopen]=useState(false)

    useEffect(() => {
        if (sessionStorage.getItem("user")) {
            const existinguser = JSON.parse(sessionStorage.getItem("user"))
            setuserdetails({ ...userdetails, name: existinguser?.name, email: existinguser?.email, password: existinguser?.password, description: existinguser?.description, role: existinguser?.role })
            setexistingimg(existinguser.photo)


        }


    }, [])
    useEffect(() => {
        if (userdetails.photo) {
            setpreview(URL.createObjectURL(userdetails.photo))

        }

    }, [userdetails.photo])
    const handleupdate =async () => {
        const { name, email, password, description, role, photo } = userdetails
        if (name && email && password && description && role) {
            const reqbody = new FormData()
            reqbody.append("name", name)
            reqbody.append("email", email)
            reqbody.append("password", password)
            reqbody.append("description", description)
            reqbody.append("role", role)
            preview ? reqbody.append("photo", photo) : reqbody.append("photo", existingimg)
         
            const token = sessionStorage.getItem("token")
            if (token) {
                const reqheader = {
                    "content-type": "multipart/form-data",
                    "authorization": `Bearer ${token}`
                }
                try{
                    const result=await updateprofileAPI(reqbody,reqheader)
                    console.log(result);
                    if(result.status==200){
                        sessionStorage.setItem("user",JSON.stringify(result.data))
                        setisopen(false)


                    }
                    

                }
                catch(err){
                    console.log(err);
                    

                }
            }





        }
    }


    return (
        <div className='min-h-screen py-12 mt-12 bg-gray-600'>
            <div className='max-w-6xl mx-auto shadow-xl bg-white rounded p-8 mt-14 '>
                <div className='flex flex-col md:flex-row p-5 gap-5'>
                    <div className='w-40 h-40 rounded-full border-4 border-gray-300'>
                        {
                            existingimg == "" ?
                                <img src={preview ? preview : "https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png"} alt="" className='w-full h-full object-cover' />
                                :
                                <img src={preview ? preview : `${SERVER_URL}/uploads/${existingimg}`} alt="" className='w-full h-full object-cover' />




                        }



                    </div>
                    <div className='mx-8'>
                        <h1 className='text-4xl font-bold text-gray-600'>Welcome {userdetails.name}</h1>
                        <p className='mt-3'><span className='font-bold  '>Email: </span>{userdetails.email}</p>
                        <p className='mt-2'><span className='font-bold  '>Role: </span>{userdetails.role}</p>
                        <p className='mt-2'><span className='font-bold '>Bio: </span>{userdetails.description}</p>
                        <Dialog  open={isopen} onOpenChange={setisopen}>
                            <DialogTrigger ><Button className="mt-2 p-5">Edit Here</Button>
                            </DialogTrigger>
                            <DialogContent className="sm:w-[450px] ">
                                <DialogHeader>
                                    <DialogTitle className="text-center text-2xl font-bold text-gray-800">Edit Profile</DialogTitle>
                                    <DialogDescription className="text-center">
                                        <p>Change your profile here!!</p>

                                    </DialogDescription>

                                </DialogHeader>
                                <div className='mt-2'>
                                    <div className='flex item-center gap-3 mt-2'>
                                        <Label className="w-30" >Name</Label>
                                        <Input value={userdetails?.name} onChange={(e) => setuserdetails({ ...userdetails, name: e.target.value })} className="flex-1 " placeholder="name" />
                                    </div>
                                    <div className='flex item-center gap-3 mt-2'>
                                        <Label className="w-30">Description</Label>
                                        <Input value={userdetails?.description} onChange={(e) => setuserdetails({ ...userdetails, description: e.target.value })} className="flex-1" placeholder="about" />
                                    </div>
                                    <div className='flex item-center gap-3 mt-2'>
                                        <Label className="w-30">Photo</Label>
                                        <Input
                                            onChange={(e) => setuserdetails({ ...userdetails, photo: e.target.files[0] })}
                                            className="flex-1"
                                            type="file"
                                        />
                                    </div>
                                    <div className='flex justify-end me-2 mt-2'>
                                        <Button onClick={handleupdate} >Submit</Button>
                                    </div>

                                </div>
                            </DialogContent>
                        </Dialog>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default Profile