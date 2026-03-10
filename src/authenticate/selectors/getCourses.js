import { courseState } from "../atoms/course.js";
import { selector } from "recoil"; 

export const getCourses = selector({ 
    key: 'getCourses', 
    get: ({get}) => {
        const state = get(courseState); 
        return state.user; 
    }, 
}); 