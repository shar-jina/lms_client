import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate, useParams } from "react-router-dom";
import { getonecourseAPI, enrollCourseAPI } from "@/server/allAPI";
import SERVER_URL from "@/server/server_url";
import { toast } from "react-toastify";

function EnrollPage() {
  const navigate = useNavigate();
  const { courseid } = useParams();
  const [coursedetails, setCoursedetails] = useState(null);
  console.log(coursedetails);
  
  const [loading, setLoading] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);


  useEffect(() => {
    const fetchCourseDetails = async () => {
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
          
          // Check if user already enrolled
          if (result.data.isEnrolled) {
            setIsEnrolled(true);
          }
        }
      } catch (err) {
        console.log(err);
      }
    }
    };
    fetchCourseDetails();
  }, [courseid]);

  const handleEnroll = async () => {
    const token = sessionStorage.getItem("token");
    if (token) {
      const reqheader = {
        "Content-Type": "application/json",
        "authorization": `Bearer ${token}`
      };
      try {
        setLoading(true);
        const result = await enrollCourseAPI(courseid, reqheader);

        if (result.status === 200) {
          toast.success("Enrollment successful!");
          setIsEnrolled(true);
          navigate(`/usercourses/${courseid}`, { state: { refresh: true } });
        } else {
          toast.warning(result.response?.data || "Already enrolled!");
          setIsEnrolled(true); // Ensure state updates if already enrolled
        }
      } catch (err) {
        console.log(err);
        toast.warning("Enrollment failed!");
      } finally {
        setLoading(false);
      }
    }
  };

  if (!coursedetails) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center py-10">
      <Card className="w-full max-w-md p-8 rounded-xl shadow-lg bg-white">
        {/* Course Info */}
        <div className="text-center mb-6">
          <img
            src={`${SERVER_URL}/uploads/${coursedetails.coursethumbnail}`}
            alt="Course Thumbnail"
            className="w-32 h-32 mx-auto rounded-full object-cover shadow-md"
          />
          <h2 className="text-2xl font-bold text-gray-900 mt-4">
            {coursedetails.coursetitle}
          </h2>
          <p className="text-gray-600 mt-2">{coursedetails.subtitle}</p>
        </div>

        {/* Payment Card */}
        <div className="bg-gray-50 p-6 rounded-xl shadow-inner mb-6">
          <div className="flex justify-between mb-4">
            <span className="font-semibold text-gray-700">Course Price</span>
            <span className="font-bold text-xl text-green-600">₹ {coursedetails.courseprice}</span>
          </div>
          <div className="flex justify-between mb-2">
            <span className="text-gray-500">Taxes</span>
            <span className="text-gray-500">₹ 0</span>
          </div>
          <hr className="my-3" />
          <div className="flex justify-between font-bold text-gray-900 text-lg">
            <span>Total</span>
            <span>₹ {coursedetails.courseprice}</span>
          </div>
        </div>

        {/* Enroll Button */}
        <Button
          onClick={handleEnroll}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 text-lg rounded-md"
          disabled={loading || isEnrolled}
        >
          {loading ? "Processing..." : isEnrolled ? "Already Enrolled" : "Pay & Enroll Now"}
        </Button>

        {/* UPI / Payment Note */}
        <p className="text-center text-gray-500 mt-4 text-sm">
          You will be redirected to a secure payment gateway.
        </p>
      </Card>
    </div>
  );
}

export default EnrollPage;

