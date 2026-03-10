import React from 'react'
import { useNavigate } from 'react-router-dom';
import { useRecoilValue } from 'recoil';
import { userRoleState } from '../authenticate/selectors/userRole';


const Landing = () => { 

  const navigate = useNavigate(); 
  const role = useRecoilValue(userRoleState); 


    if(role === 'admin') { 
        return ( 

            <div className='flex justify-center w-full mt-40'>  

                <div>
                    <h1 style={{  fontWeight: 600, display: "flex", justifyContent: "center" }} className="sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-white">
                    Logged in as an<span className='text-indigo-500'>&nbsp;Admin</span>&nbsp;
                    </h1>
                    <h1 style={{  fontWeight: 600, display: "flex", justifyContent: "center" }} className="sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-white">
                    <span className='text-indigo-500'>Create & Assign</span>&nbsp;Courses to the Instructors!
                    </h1>
                </div> 

            </div>

        )
    } else if (role === 'instructor') { 

        return (

            <div className='flex justify-center w-full mt-40'>  

                <div>
                    <h1 style={{  fontWeight: 600, display: "flex", justifyContent: "center" }} className="sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-white">
                    Logged in as an<span className='text-indigo-500'>&nbsp;Instructor</span>&nbsp;
                    </h1>
                    <h1 style={{  fontWeight: 600, display: "flex", justifyContent: "center" }} className="sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-white">
                    <span className='text-indigo-500'>Check your Schedule</span>&nbsp;assigned by Admins!
                    </h1>
                </div> 

            </div>

        )

    } else { 

        return ( 

            <div className='flex justify-center w-full mt-40'>  

                    <div>
                        <h1 style={{  fontWeight: 600, display: "flex", justifyContent: "center" }} className="sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-white">
                        Login/Signup as an<span className='text-indigo-500'>&nbsp;Admin</span>&nbsp;or
                        </h1>
                        <h1 style={{  fontWeight: 600, display: "flex", justifyContent: "center" }} className="sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-white">
                        <span className='text-indigo-500'>Instructor</span>&nbsp;
                        </h1>
                    </div> 

                </div>

        )

    }

}

export default Landing