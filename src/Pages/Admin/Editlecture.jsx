import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { editlectureAPI, removelectureAPI } from '@/server/allAPI'
import { Label } from '@radix-ui/react-label'

import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'

function Editlecture() {
    const navigate = useNavigate()
    const { courseid, lectureid } = useParams()
    const location = useLocation()
    const lecturedata = location.state

    const [lecture, setlecture] = useState({
        lecturetitle: "",
        videourl: "",
        ispreviewfree: false
    })

    const [existingvideo, setexistingvideo] = useState("")
    const [isinvalidurl, setisinvalidurl] = useState(false)

    useEffect(() => {
        if (lecturedata) {
            setlecture({
                lecturetitle: lecturedata.lecturetitle,
                videourl: lecturedata.videourl,
                ispreviewfree: lecturedata.ispreviewfree
            })
            setexistingvideo(lecturedata.videourl)
        }
    }, [lecturedata])

    // Convert YouTube URL → embed URL
    const embededurl = (url) => {
        if (url.includes("v=")) {
            const videoId = url.split("v=")[1].slice(0, 11)
            setlecture({ ...lecture, videourl: `https://www.youtube.com/embed/${videoId}` })
            setisinvalidurl(false)
        } else {
            setlecture({ ...lecture, videourl: "" })
            setisinvalidurl(true)
        }
    }

    const handleupdate = async () => {
        const { lecturetitle, videourl, ispreviewfree } = lecture

        if (!lecturetitle) return

        const reqbody = {
            lecturetitle,
            videourl,
            ispreviewfree
        }

        const token = sessionStorage.getItem("token")

        if (token) {
            const reqheader = {
                "Content-Type": "application/json",
                "authorization": `Bearer ${token}`
            }

            try {
                const result = await editlectureAPI(courseid, lectureid, reqbody, reqheader)

                if (result.status === 200) {
                    navigate(`/admin/courses`)
                }

            } catch (err) {
                console.log(err)
            }
        }
    }

    const handledelete = async () => {
        const token = sessionStorage.getItem("token")

        if (token) {
            const reqheader = {
                "authorization": `Bearer ${token}`
            }

            try {
                const result = await removelectureAPI(courseid, lectureid, reqheader)
                if (result.status === 200) {
                    navigate(`/admin/update/${courseid}/lecture`, { state: Date.now() })
                }
            } catch (err) {
                console.log(err)
            }
        }
    }

    return (
        <div className='mt-15 p-5 bg-gray-200'>
            <div className='m-5'>
                <div className='flex '>
                    <Button onClick={() => navigate(`/admin/update/${courseid}`)} className="rounded p-3 ">
                        <i className="fa-solid fa-arrow-left"></i>
                    </Button>
                    <h1 className='text-xl text-gray-800 font-bold ms-2'>Let's Update Lecture</h1>
                </div>

                <Button onClick={handledelete} className="bg-red-500 text-white mt-5">Remove Lecture</Button>

                {/* lecture title */}
                <div className='mt-5'>
                    <Label className='font-bold'>Lecture Title</Label>
                    <Input
                        className="mt-2 bg-white"
                        type="text"
                        value={lecture.lecturetitle}
                        onChange={(e) => setlecture({ ...lecture, lecturetitle: e.target.value })}
                    />
                </div>

                {/* Video URL */}
                <div className='mt-5 flex flex-col'>
                    <Label className='font-bold'>Lecture Video (YouTube URL)</Label>
                    <div className='flex flex-col mt-4'>
                        <Input
                            className="mt-2 bg-white w-75 ms-4"
                            type="text"
                            placeholder="Enter YouTube URL"
                            value={lecture.videourl}
                            onChange={(e) => embededurl(e.target.value)}

                        />
                        <div className='flex mt-5'>
                            <Switch
                                checked={lecture.ispreviewfree}
                                onCheckedChange={(value) => {
                                    
                                    setlecture({ ...lecture, ispreviewfree: value })  
                                }}
                            />
                            <h1 className='ms-3 mt-2 font-bold'>is this video FREE</h1>

                        </div>

                    </div>



                    {isinvalidurl && (
                        <p className="text-red-600 text-sm mt-1">Invalid YouTube URL </p>
                    )}

                    {/* Preview */}
                    {lecture.videourl ? (
                        <iframe
                            src={lecture.videourl}
                            className="mt-2 w-100 h-40 mt-3"
                            allowFullScreen
                        />
                    ) : existingvideo ? (
                        <iframe
                            src={existingvideo}
                            className="mt-2 w-100 h-40 mt-3"
                            allowFullScreen
                        />
                    ) : null}
                </div>
            </div>

            <Button className="m-5 bg-gray-800 text-white" onClick={handleupdate}>Upload</Button>
        </div>
    )
}

export default Editlecture
