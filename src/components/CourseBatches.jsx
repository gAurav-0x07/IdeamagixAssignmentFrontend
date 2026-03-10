import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CourseDetailsModal = ({ selectedCourseId }) => {
  const [course, setCourse] = useState(null);

  useEffect(() => {
    const fetchCourseData = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`http://localhost:5000/api/courses/${selectedCourseId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        // This response.data now includes the fully populated batches!
        setCourse(response.data);
      } catch (error) {
        console.error("Failed to load course details");
      }
    };

    if (selectedCourseId) {
      fetchCourseData();
    }
  }, [selectedCourseId]);

  if (!course) return <p>Loading course details...</p>;

  return (
    <div className="course-modal">
      <h2>{course.name} - Batches</h2>
      
      {/* Check if there are batches to display */}
      {course.batches.length === 0 ? (
        <p>No batches scheduled for this course yet.</p>
      ) : (
        <ul>
          {/* Map through the populated batches array */}
          {course.batches.map((batch) => (
            <li key={batch._id} style={{ borderBottom: '1px solid #ccc', padding: '10px 0' }}>
              <strong>Date:</strong> {new Date(batch.date).toLocaleDateString()} <br />
              <strong>Instructor:</strong> {batch.instructor.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CourseDetailsModal;