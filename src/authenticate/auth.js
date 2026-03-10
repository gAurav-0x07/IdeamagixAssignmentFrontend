import { atom } from 'recoil';

export const authState = atom({
    key: 'authState', // unique ID (with respect to other atoms/selectors)
    default: {
        isAuthenticated: false,
        user: null, // This will hold the { _id, name, email, role } sent from the backend
        token: localStorage.getItem('token') || null,
    },
});

