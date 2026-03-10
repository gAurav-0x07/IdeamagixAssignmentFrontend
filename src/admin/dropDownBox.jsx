import React, { useState, useEffect } from 'react';
import axios from 'axios';

const InstructorDropdown = ({ onSelectInstructor }) => {
    const [instructors, setInstructors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchInstructors = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await axios.get(`${process.env.REACT_APP_BASE_URL}/admin/instructors`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                
                setInstructors(response.data.instructors || response.data);
                setLoading(false);
            } catch (error) {
                console.error("Failed to fetch instructors", error);
                setLoading(false);
            }
        };

        fetchInstructors();
    }, []);

    if (loading) return <div className="text-slate-400">Loading instructors...</div>;

    return (
        <div className="flex flex-col mb-4">
            <label className="text-base font-semibold text-slate-700 mb-2">
                Assign Instructor
            </label>
            <select 
                onChange={(e) => onSelectInstructor(e.target.value)}
                className="p-3 bg-[#1e293b] text-slate-100 border border-slate-600 rounded focus:outline-none focus:border-[#38bdf8]"
                defaultValue="" // Forces the "Select an instructor" option to show first
            >
                <option value="" disabled>-- Select an Instructor --</option>
                
                {instructors.map((inst) => (
                    <option key={inst._id} value={inst._id}>
                        {inst.name} ({inst.email})
                    </option>
                ))}
            </select>
        </div>
    );
};

export default InstructorDropdown;