
import { useEffect, useState } from "react";
import {useNavigate} from "react-router-dom";
import axios from "axios";
import { useRecoilValue, useSetRecoilState, useRecoilState } from "recoil";
import { courseState } from "../authenticate/atoms/course.js";


function MyCourses() {
    // const currCourses = useRecoilValue(courseState); 
    const [courses, setCourses] = useRecoilState(courseState);
    const navigate = useNavigate(); 

    const init = async () => {

        try { 

        const response = await axios.get(`${process.env.REACT_APP_BASE_URL}/admin/courses`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        }); 

        const fetchedCourses = response.data.courses || response.data;
        setCourses(fetchedCourses);
        console.log(response.data);

        } catch(error){ 
            console.log("error"); 
        } 

    }

    useEffect(() => {
        init();
    }, []);

    if(courses.length != 0){
        return <div style={{display: "flex", flexWrap: "wrap", justifyContent: "center"}}>
        {courses.map(course => {
            return <Course course={course} />}
        )}
        </div>

        

    } else { 
        return ( 
            <div className="mt-32" style={{justifyContent: "center" }}>
                <h1 style={{  fontWeight: 600, display: "flex", justifyContent: "center" }} className="sm:text-2xl md:text-4xl lg:text-5xl xl:text-7xl text-white">
                    You haven't published any <span className='text-indigo-500'>&nbsp;course&#58;&#40;</span>
                </h1>
                <h3 style={{ fontWeight: 600, display: "flex", justifyContent: "center" }} className="sm:text-xl md:text-3xl lg:text-4xl xl:text-5xl mt-7 text-white">
                    Go to the <span className='text-indigo-500'>&nbsp;create course&nbsp;</span> section and create em!!!
                </h3>
            </div>
        )
    }


}

//@ts-ignore
export function Course({course}) {
    const navigate = useNavigate();
    console.log(course.id);  
    return ( 

        <div className="z-10">

        <div style={{display: "flex", justifyContent: "center", marginTop: 20}} >
        <div className="relative flex flex-col mt-6 text-gray-700 bg-white shadow-md bg-clip-border rounded-xl w-96 m-7">
        <div
            className="relative h-56 mx-4 -mt-6 overflow-hidden text-white shadow-lg bg-clip-border rounded-xl bg-blue-gray-500 shadow-blue-gray-500/40">
            <img
            src={course?.image} 
            alt="card-image" />
        </div>
        <div className="p-6">
            <h5 className="block mb-2 font-sans text-xl antialiased font-semibold leading-snug tracking-normal text-blue-gray-900">
            {course.name}
            </h5>
            <p className="block font-sans text-base antialiased font-light leading-relaxed text-inherit">  
            {course.description}
            </p>
        </div>
        <div className="p-6 pt-0">
            <button
            onClick={() => {
                navigate(`/admin/myCourses/${course._id}`);
            }}
            className="align-middle select-none font-sans font-bold text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 px-6 rounded-lg bg-indigo-500 text-white shadow-md shadow-gray-900/10 hover:shadow-lg hover:shadow-gray-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none"
            type="button">
            View Course
            </button>
        </div>
        </div>
        </div>
        </div> 

    )

}

// https://images.unsplash.com/photo-1540553016722-983e48a2cd10?ixlib=rb-1.2.1&amp;ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&amp;auto=format&amp;fit=crop&amp;w=800&amp;q=80

// https://www.designmantic.com/blog/wp-content/uploads/2018/07/Animated-Logos.jpg

// https://media.geeksforgeeks.org/wp-content/cdn-uploads/20191024153250/10-Tips-For-Effective-Web-Designing-in-2019.png

export default MyCourses;