import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import SERVER_URL from "@/server/server_url";
import { getonecourseAPI } from "@/server/allAPI";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

function Coursedetail() {
  const navigate = useNavigate();
  const { courseid } = useParams();
  const location = useLocation();

  const [coursedetails, setCoursedetails] = useState({});
  const [selectedLecture, setSelectedLecture] = useState(null);
  const [isEnrolled, setIsEnrolled] = useState(false);

  const getonecourse = async () => {
      const token = sessionStorage.getItem("token");
    if (token) {
      const reqheader = {
        "Content-Type": "application/json",
        "authorization": `Bearer ${token}`
      };
    try {
      const result = await getonecourseAPI(courseid,reqheader);
      if (result.status === 200) {
        setCoursedetails(result.data);
        setIsEnrolled(result.data.isEnrolled || false); // enrollment status

        // Auto-select first free or unlocked lecture
        const firstLecture = result.data.lecture?.find(
          lec => lec.ispreviewfree || result.data.isEnrolled
        );
        if (firstLecture) setSelectedLecture(firstLecture);
      }
    } catch (err) {
      console.log(err);
    }
  }
  };

  useEffect(() => {
    getonecourse();
  }, [location.state?.refresh]);

  const handleLectureClick = (lec) => {
    if (lec.ispreviewfree || isEnrolled) {
      setSelectedLecture(lec);
    } else {
      toast.warning("This lecture is locked. Please enroll to unlock.");
      navigate(`/enroll/${courseid}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-200 py-10">
      <Card className="m-5 p-6 rounded bg-white">

        {/* Back Button */}
        <div className="flex items-center mb-6">
          <Button onClick={() => navigate(`/`)} className="rounded p-3">
            <i className="fa-solid fa-arrow-left"></i>
          </Button>
          <h1 className="text-xl text-gray-800 font-bold ms-3">Course Details</h1>
        </div>

        {/* Thumbnail + Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-4">
          <img
            src={`${SERVER_URL}/uploads/${coursedetails.coursethumbnail}`}
            alt="thumbnail"
            className="rounded-xl shadow-lg w-full h-70 object-cover"
          />
          <div>
            <h1 className="font-bold text-3xl text-gray-900">{coursedetails.coursetitle}</h1>
            <p className="text-gray-700 mt-2">{coursedetails.subtitle}</p>
            <div className="mt-4">
              <p><b>Category:</b> {coursedetails.category}</p>
              <p className="mt-1"><b>Level:</b> {coursedetails.courselevel}</p>
            </div>
            <h1 className="font-bold text-2xl text-green-600 mt-5">₹ {coursedetails.courseprice}</h1>
            <Button className="mt-5 w-full bg-blue-600 text-white" onClick={() => navigate(`/enroll/${courseid}`)}>
              Enroll Now
            </Button>
          </div>
        </div>

        {/* Description */}
        <div className="mt-10 px-5">
          <h2 className="text-xl font-bold text-gray-800">About this course</h2>
          <p className="text-gray-700 mt-2 leading-7">
            {coursedetails.description || "No description available"}
          </p>
        </div>

        {/* Lectures */}
        <div className="mt-10 px-5">
          <h2 className="text-xl font-bold text-gray-800">Course Lectures</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">

            {/* LEFT: Lecture List */}
            <div className="border rounded-lg p-3 bg-gray-50 h-[400px] overflow-y-scroll">
              {coursedetails.lecture?.length > 0 ? (
                coursedetails.lecture.map((lec, index) => (
                  <div
                    key={index}
                    onClick={() => handleLectureClick(lec)}
                    className={`flex items-center justify-between bg-gray-200 p-3 rounded mt-2
                      ${lec.ispreviewfree || isEnrolled ? "cursor-pointer hover:bg-gray-300" : "cursor-not-allowed opacity-60"}`}
                  >
                    <h3 className="font-semibold text-gray-800">{lec.lecturetitle}</h3>
                    {lec.ispreviewfree || isEnrolled ? (
                      <i className="fa-solid fa-play text-green-600 text-lg"></i>
                    ) : (
                      <i className="fa-solid fa-lock text-red-600 text-lg"></i>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-gray-600 mt-3">No lectures uploaded yet.</p>
              )}
            </div>

            {/* RIGHT: Lecture Content */}
            <div className="md:col-span-2 border rounded-lg p-5 bg-white shadow">
              {selectedLecture ? (
                <>
                  <h2 className="text-xl font-semibold">{selectedLecture.lecturetitle}</h2>
                  {(selectedLecture.ispreviewfree || isEnrolled) ? (
                    selectedLecture.videourl?.includes("youtube") ? (
                      <iframe
                        src={selectedLecture.videourl}
                        className="w-full h-64 mt-4 rounded-lg"
                        allowFullScreen
                      />
                    ) : (
                      <video controls className="w-full mt-4 rounded-lg">
                        <source src={selectedLecture.videourl} />
                      </video>
                    )
                  ) : (
                    <p className="text-red-500 mt-5">This lecture is locked. Enroll to access.</p>
                  )}
                </>
              ) : (
                <p className="text-gray-600">Select a lecture to view the content.</p>
              )}
            </div>



          </div>
        </div>

      </Card>
    </div>
  );
}

export default Coursedetail;


