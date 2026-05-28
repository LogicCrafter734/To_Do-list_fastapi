
"use client";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
    const { logout } = useContext(AuthContext);

    return (
        <nav className="sticky top-0 z-50 backdrop-blur-md bg-slate-900/80 border-b border-slate-700 px-6 py-4 flex justify-between items-center shadow-lg">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent tracking-tight">
                FitnessPro
            </div>
            <div className="flex items-center gap-6">
                <span className="text-sm text-slate-400 hidden md:block">Welcome back!</span>
                <button 
                    onClick={logout} 
                    className="text-sm font-semibold text-white bg-red-600 hover:bg-red-700 px-4 py-2 rounded-full transition-all shadow-md hover:shadow-red-500/30"
                >
                    Logout
                </button>
            </div>
        </nav>
    );
}