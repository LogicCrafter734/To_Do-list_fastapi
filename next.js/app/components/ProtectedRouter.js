"use client";
import { useContext, useEffect } from "react";
import { useRouter } from "next/navigation";
import {AuthContext} from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
    // 1. Fixed: useContext (lowercase 'u', capital 'C')
    // 2. Fixed: AuthContext (must match your import name)
    const { user } = useContext(AuthContext); 
    
    // 3. Fixed: useRouter() (capital 'R')
    const router = useRouter(); 

    useEffect(() => {
        if (!user) {
            router.push('/login');
        }
    }, [user, router]);

    // If there is no user, show nothing while redirecting
    return user ? children : null;
};

export default ProtectedRoute;