import logo from './logo.svg';
import './App.css';
import Appbar from './components/Appbar.jsx';
import InitUser from './components/InitUser.jsx';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useSetRecoilState, RecoilRoot } from 'recoil';
import AdminSignup from './components/adminSignup.jsx';
import AdminLogin from './components/adminLogin.jsx';
import InstructorLogin from './components/instructorLogin.jsx';
import InstructorSignup from './components/instructorSignup.jsx';
import AddCourse from './admin/addCourse.jsx';
import CoursePublished from './admin/coursePublished.jsx';
import MyCourses from './admin/myCourses.jsx';
import CourseDetails from './admin/courseDetails.jsx';
import InstructorLectures from './instructor/lectures.jsx';
import Landing from './components/landing.jsx';


function App() {
  return (
    
    <RecoilRoot>
      <div style={{width: "100vw",
          // height: "100vh",
          backgroundColor: "#0F172A"
      }}
      >       
              <Router> 
                  <InitUser />
                  <Appbar /> 
                  <Routes>
                      <Route path={"/adminLogin"} element={<AdminLogin />} />
                      <Route path={"/adminSignup"} element={<AdminSignup />} />
                      <Route path={"/instructorLogin"} element={<InstructorLogin />} />
                      <Route path={"/instructorSignup"} element={<InstructorSignup />} />
                      <Route path={"/"} element={<Landing />} />

                      <Route path={"/admin/addCourses"} element={<AddCourse />} />
                      <Route path={"/admin/courses/published"} element={<CoursePublished />} />
                      <Route path={"/admin/myCourses"} element={<MyCourses />} />
                      <Route path={"/admin/myCourses/:courseId"} element={<CourseDetails />} />

                      <Route path={"/instructor/lectures"} element={<InstructorLectures />} />

                  </Routes>
              </Router>

      </div>
    </RecoilRoot>

  );
}

export default App;
