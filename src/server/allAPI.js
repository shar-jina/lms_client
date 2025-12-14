import commonAPI from "./commonAPI"
import SERVER_URL from "./server_url"





//api for register
export const registerAPI=async(reqbody)=>{
    return await commonAPI("POST",`${SERVER_URL}/register`,reqbody,)



}
//api for login
export const loginAPI=async(reqbody)=>{
    return await commonAPI("POST",`${SERVER_URL}/login`,reqbody,)



}
//updateprofile
export const updateprofileAPI=async(reqheader,reqbody)=>{
    return await commonAPI("PUT",`${SERVER_URL}/updateprofile`,reqheader,reqbody)



}
//createcourse
export const createcourseAPI=async(reqheader,reqbody)=>{
    return await commonAPI("POST",`${SERVER_URL}/addcourse`,reqheader,reqbody)



}
//getcourese
export const getcourseAPI=async(reqheader)=>{
    return await commonAPI("GET",`${SERVER_URL}/getcourse`,{},reqheader)



}
//getonecourse
export const getonecourseAPI=async(courseid,reqheader)=>{
    return await commonAPI("GET",`${SERVER_URL}/getonecourse/${courseid}`,{},reqheader)



}
export const editcourseAPI=async(courseid,reqheader,reqbody)=>{
    return await commonAPI("PUT",`${SERVER_URL}/editcourse/${courseid}`,reqheader,reqbody)



}
//addlecture
export const addlectureAPI=async(courseid,reqbody,reqheader)=>{
    return await commonAPI("POST",`${SERVER_URL}/addlecture/${courseid}`,reqbody,reqheader)



}
//get one course lecture
export const getcourselectureAPI=async(courseid,reqheader)=>{
    return await commonAPI("GET",`${SERVER_URL}/getcourselecture/${courseid}`,{},reqheader)



}
export const editlectureAPI=async(courseid,lectureid,reqbody,reqheader)=>{
    return await commonAPI("PUT",`${SERVER_URL}/${courseid}/editlecture/${lectureid}`,reqbody,reqheader)



}
export const removelectureAPI=async(courseid,lectureid,reqheader)=>{
    return await commonAPI("DELETE",`${SERVER_URL}/${courseid}/deletelecture/${lectureid}`,{},reqheader)



}
export const ispublishedAPI=async(courseid)=>{
    return await commonAPI("PATCH",`${SERVER_URL}/toggle/${courseid}`)



}
export const removecourseAPI=async(courseid,reqheader)=>{
    return await commonAPI("DELETE",`${SERVER_URL}/deletecourse/${courseid}`,{},reqheader)



}
//getpublishcourse
export const getpublishcourseAPI=async()=>{
    return await commonAPI("GET",`${SERVER_URL}/getpublishcourse`,{})

}

export const enrollCourseAPI=async(courseid,reqheader)=>{
    return await commonAPI("POST",`${SERVER_URL}/enrollcourse/${courseid}`,{},reqheader)

}


