import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import {useNavigate} from "react-router-dom";
import InstructorDropdown from './dropDownBox.jsx';

function CourseDetails() {
    const { courseId } = useParams();
    const [course, setCourse] = useState(null);

    const [lectureNo, setLectureNo] = useState(1); 
    const navigate = useNavigate(); 

    const [selectedInstructorId, setSelectedInstructorId] = useState("");

    const [date, setDate] = useState("");

    useEffect(() => {
        const fetchCourse = async () => {
            const res = await axios.get(`${process.env.REACT_APP_BASE_URL}/admin/courses/${courseId}`, { 
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            setCourse(res.data);
            // console.log("here it is");
            // console.log(res.data); 
        };
        fetchCourse();
    }, [courseId]);


    const handleDelete = async (lectureId) => {
        try {
            await axios.delete(`${process.env.REACT_APP_BASE_URL}/admin/lectures/${lectureId}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });

            setCourse({
                ...course,
                batches: course.batches.filter(b => b._id !== lectureId)
            });
        } catch (err) {
            alert("Delete failed");
        }
    };

    if (!course) return <div>Loading...</div>;

    return (

        <div>

        <div className='flex justify-center'>

            <div className="relative flex flex-col text-gray-700 bg-white shadow-md w-96 rounded-xl bg-clip-border mt-20">
            <div
                className="relative grid mx-4 mb-4 -mt-6 overflow-hidden text-white shadow-lg h-28 place-items-center rounded-3xl bg-gradient-to-tr from-indigo-700 to-indigo-500 bg-clip-border shadow-gray-900/20">
                <h3 className="block font-sans text-3xl antialiased font-semibold leading-snug tracking-normal text-white">
                Assign Lecture
                </h3>
            </div>
            <div className="flex flex-col gap-4 p-6">


                <div className="relative h-11 w-full min-w-[200px]">
                    <label className="text-base font-semibold text-slate-700 mb-2">
                        Lecture Date
                    </label>
                    <input 
                        type="date" 
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="ml-4 p-2 bg-[#1e293b] text-slate-100 border border-slate-600 rounded focus:outline-none focus:border-[#38bdf8] [color-scheme:dark]"
                        required
                    />
                </div>

                <InstructorDropdown 
                    onSelectInstructor={(id) => setSelectedInstructorId(id)} 
                />

                <div className="relative h-11 w-full min-w-[200px]">
                <input
                    onChange={(e) => {
                        {Number.isNaN(lectureNo) ? setLectureNo(1) : setLectureNo(parseInt((e.target.value)))}
                    }}
                    className="w-full h-full px-3 py-3 font-sans text-sm font-normal transition-all bg-transparent border rounded-md peer border-blue-gray-200 border-t-transparent text-blue-gray-700 outline outline-0 placeholder-shown:border placeholder-shown:border-blue-gray-200 placeholder-shown:border-t-blue-gray-200 focus:border-2 focus:border-gray-900 focus:border-t-transparent focus:outline-0 disabled:border-0 disabled:bg-blue-gray-50"
                    placeholder=" " />
                <label
                    className="before:content[' '] after:content[' '] pointer-events-none absolute left-0 -top-1.5 flex h-full w-full select-none !overflow-visible truncate text-[11px] font-normal leading-tight text-gray-500 transition-all before:pointer-events-none before:mt-[6.5px] before:mr-1 before:box-border before:block before:h-1.5 before:w-2.5 before:rounded-tl-md before:border-t before:border-l before:border-blue-gray-200 before:transition-all after:pointer-events-none after:mt-[6.5px] after:ml-1 after:box-border after:block after:h-1.5 after:w-2.5 after:flex-grow after:rounded-tr-md after:border-t after:border-r after:border-blue-gray-200 after:transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:leading-[4.1] peer-placeholder-shown:text-blue-gray-500 peer-placeholder-shown:before:border-transparent peer-placeholder-shown:after:border-transparent peer-focus:text-[11px] peer-focus:leading-tight peer-focus:text-gray-900 peer-focus:before:border-t-2 peer-focus:before:border-l-2 peer-focus:before:!border-gray-900 peer-focus:after:border-t-2 peer-focus:after:border-r-2 peer-focus:after:!border-gray-900 peer-disabled:text-transparent peer-disabled:before:border-transparent peer-disabled:after:border-transparent peer-disabled:peer-placeholder-shown:text-blue-gray-500">
                    Lecture No.
                </label>
                </div>


                <div className="-ml-2.5">

                </div>
            </div>
            <div className="p-6 pt-0">
                <button
                onClick={async () => {

                    try {
                        console.log("here now");
                        if (!selectedInstructorId || !date) {
                            console.log("no date now");
                            return alert("Please select both an instructor and a date!");
                        }

                        console.log(date); 
                        console.log(selectedInstructorId);

                        const response = await axios.post(`${process.env.REACT_APP_BASE_URL}/admin/courses/${courseId}/batches`, {
                            instructorId: selectedInstructorId, 
                            date: date, 
                            lectureNumber: lectureNo
                        }, {
                            headers: {
                                "Content-type": "application/json",
                                "Authorization": "Bearer " + localStorage.getItem("token")
                            }
                        });

                        setCourse(prevCourse => ({
                            ...prevCourse,
                            batches: [...prevCourse.batches, response.data.batch] 
                        }));

                        console.log("solved");

                        navigate(`/admin/myCourses/${courseId}`);

                    } catch(error) { 
                        if (error.response) {
                            
                            if (error.response.status === 400) {

                                alert(`Instructor is not available on the same day!`); 
                            }

                            if (error.response.status === 404) {
                                alert("Endpoint not found!");
                            }
                        }
                    }

                }}
                className="block w-full select-none rounded-2xl bg-gradient-to-tr from-indigo-700 to-indigo-500 py-3 px-6 text-center align-middle font-sans text-lg font-bold uppercase text-white shadow-md shadow-gray-900/10 transition-all hover:shadow-lg hover:shadow-gray-900/20 active:opacity-[0.85] disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                type="button">
                Assign
                </button>

            </div>
            </div>

            </div>


        <div className='flex flex-col m-auto justify-center w-full mt-10'>
            <h1 className='text-xl text-white flex justify-center'>Course Name : {course.name}</h1>
            
            <div className='w-full flex justify-center'>

                <div className="mt-10 ">
                    {course.batches.map((batch) => (
                        <div key={batch._id} className='flex justify-center text-[#0F172A] pt-4 pb-4 mb-4 w-96 bg-white rounded-xl font-bold'>
                            <span className='w-auto'>{batch.instructor?.name} : {batch.date.split('T')[0]}</span>
                            <button className='w-1/4 bg-red-300 ml-4 rounded-xl' onClick={() => handleDelete(batch._id)}>Delete</button>
                        </div>
                    ))}
                </div>

            </div>

        </div>

        </div>
    );
}


export default CourseDetails;