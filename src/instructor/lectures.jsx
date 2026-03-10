import React, { useEffect, useState } from 'react';
import axios from 'axios';

function InstructorLectures() {
    const [lectures, setLectures] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMySchedule = async () => {
            try {
                const token = localStorage.getItem('token');                
                
                const response = await axios.get(`${process.env.REACT_APP_BASE_URL}/instructor/lectures`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                
                setLectures(response.data.lectures || response.data);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching schedule:", error);
                alert("Noo00"); 
                setLoading(false);
            }
        };

        fetchMySchedule();
    }, []);

    if (loading) return <div className="p-6 text-slate-400 flex justify-center w-full">Loading your schedule...</div>;

    return (
        <div className="p-6 bg-[#0f172a] min-h-screen text-slate-100">
            <h1 className="text-3xl font-bold text-[#38bdf8] mb-8">My Lecture Schedule</h1>

            {lectures.length === 0 ? (
                <div className="bg-[#1e293b] p-6 rounded border border-slate-700 text-center">
                    <p className="text-slate-400 text-lg">You have no upcoming lectures scheduled at the moment.</p>
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

                    {lectures.map((lecture) => (
                        <div key={lecture._id} className="bg-[#1e293b] p-5 rounded-xl border border-slate-700 shadow-lg hover:border-[#38bdf8] transition-colors">
                            
                            <h2 className="text-2xl font-bold text-white mb-4">
                                {lecture.course?.name || "Unknown Course"}
                            </h2>
                            
                            <div className="flex flex-col gap-2">
                                <div className="bg-[#0f172a] p-3 rounded border border-slate-700">
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Date</span>
                                    <span className="text-lg text-slate-100">
                                        {new Date(lecture.date).toLocaleDateString('en-GB', {
                                            weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'
                                        })}
                                    </span>
                                </div>

                                <div className="bg-[#0f172a] p-3 rounded border border-slate-700">
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Lecture Number</span>
                                    <span className="text-lg font-semibold text-[#38bdf8]">
                                        #{lecture.lectureNumber}
                                    </span>
                                </div>
                            </div>

                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default InstructorLectures;