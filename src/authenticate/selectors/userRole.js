import { authState } from "../auth.js";
import { selector } from "recoil"; 

export const userRoleState = selector({ 
    key: 'userRoleState', 
    get: ({get}) => {
        const state = get(authState); 
        return state.user?.role; 
    }, 
}); 
