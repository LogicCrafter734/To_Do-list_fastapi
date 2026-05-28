"use client"; // Required because we use state and context
import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext"; // Adjust path if needed

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  
  // Pull the login function from your context
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => { // Remove the ": React.FormEvent"
    e.preventDefault();
    await login(username, password);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-8 bg-white shadow-md rounded-lg">
        <h1 className="text-2xl font-bold">Login</h1>
        <input 
          type="text" 
          placeholder="Username" 
          className="border p-2 rounded"
          onChange={(e) => setUsername(e.target.value)} 
        />
        <input 
          type="password" 
          placeholder="Password" 
          className="border p-2 rounded"
          onChange={(e) => setPassword(e.target.value)} 
        />
        <button type="submit" className="bg-black text-white p-2 rounded">
          Sign In
        </button>
      </form>
    </div>
  );
}