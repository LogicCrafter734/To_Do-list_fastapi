"use client";
import { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import Link from "next/link";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { register } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await register(username, password);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-8 bg-white shadow-lg rounded-xl w-96">
        <h1 className="text-2xl font-bold text-center mb-2">Create Account</h1>
        <input 
          type="text" 
          placeholder="Choose Username" 
          className="border p-3 rounded bg-gray-50"
          onChange={(e) => setUsername(e.target.value)} 
        />
        <input 
          type="password" 
          placeholder="Choose Password" 
          className="border p-3 rounded bg-gray-50"
          onChange={(e) => setPassword(e.target.value)} 
        />
        <button type="submit" className="bg-green-600 text-white p-3 rounded font-bold hover:bg-green-700 transition">
          Sign Up
        </button>
        <div className="text-center text-sm">
            Already have an account? <Link href="/login" className="text-blue-500">Login here</Link>
        </div>
      </form>
    </div>
  );
}