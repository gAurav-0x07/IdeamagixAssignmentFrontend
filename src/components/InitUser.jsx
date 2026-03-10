import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useSetRecoilState } from 'recoil';
import { authState } from '../authenticate/auth.js';

const InitUser = () => {
    const setAuth = useSetRecoilState(authState);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const init = async () => {
            const token = localStorage.getItem('token');
            const role = localStorage.getItem('role'); 

            if (!token || !role) {
                setAuth({ isAuthenticated: false, user: null, token: null });
                return;
            }

            try {
                // Decide which route to hit based on the stored role
                const endpoint = role === 'admin' ? '/auth/admin/me' : '/auth/instructor/me';
                
                const response = await axios.get(`http://localhost:4000${endpoint}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });

                if (response.data) {
                setAuth({
                    isAuthenticated: true,
                    user: response.data,
                    token: token
                });
                }
            } catch (e) {
                console.error("Session expired or invalid");
                localStorage.clear(); 
                setAuth({ isAuthenticated: false, user: null, token: null });
            } finally {
                setLoading(false); 
            }
        };

        init();

    }, [setAuth]);

    if (loading) return <div>Loading...</div>; 
    return null;
};

export default InitUser;