"use client";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "./context/AuthContext"; 
import ProtectedRoute from "./components/ProtectedRouter"; 
import Navbar from "./components/Navbar";
import axios from "axios";

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  
  const [workouts, setWorkouts] = useState([]);
  const [routines, setRoutines] = useState([]);

  const [newWorkout, setNewWorkout] = useState({ name: "", description: "" });
  const [newRoutine, setNewRoutine] = useState({ name: "", description: "", workouts: [] });

  useEffect(() => {
    if (user) {
      fetchWorkouts();
      fetchRoutines();
    }
  }, [user]);

  const fetchWorkouts = async () => {
    try {
      const res = await axios.get("http://localhost:8000/workouts/workouts");
      setWorkouts(res.data);
    } catch (e) { console.error(e); }
  };

  const fetchRoutines = async () => {
    try {
      const res = await axios.get("http://localhost:8000/routines/");
      setRoutines(res.data);
    } catch (e) { console.error(e); }
  };

  const handleCreateWorkout = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8000/workouts/", newWorkout);
      setNewWorkout({ name: "", description: "" });
      fetchWorkouts();
    } catch (e) { alert("Error creating workout"); }
  };

  const handleCreateRoutine = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8000/routines/", {
        name: newRoutine.name,
        description: newRoutine.description,
        workouts: newRoutine.workouts
      });
      setNewRoutine({ name: "", description: "", workouts: [] });
      fetchRoutines();
    } catch (e) { alert("Error creating routine"); }
  };

  const toggleWorkoutSelection = (id) => {
    setNewRoutine(prev => {
        const isSelected = prev.workouts.includes(id);
        return isSelected 
            ? { ...prev, workouts: prev.workouts.filter(wId => wId !== id) }
            : { ...prev, workouts: [...prev.workouts, id] };
    });
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <Navbar />
        
        {/* Main Background Gradient Blob */}
        <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
        </div>

        <main className="max-w-7xl mx-auto p-6 lg:p-10">
          <header className="mb-12 text-center md:text-left">
            <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                My Dashboard
            </h1>
            <p className="text-slate-400 mt-2">Manage your fitness journey efficiently.</p>
          </header>

          {/* === FORMS SECTION === */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            
            {/* 1. Create Workout Form */}
            <div className="bg-slate-900/50 backdrop-blur-xl p-8 rounded-2xl border border-slate-800 shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold">1</div>
                    <h2 className="text-xl font-bold text-white">Create Workout</h2>
                </div>
                
                <form onSubmit={handleCreateWorkout} className="flex flex-col gap-4">
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Workout Name</label>
                        <input 
                            className="w-full bg-slate-800/50 border border-slate-700 p-3 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none transition" 
                            placeholder="e.g. Bench Press" 
                            value={newWorkout.name}
                            onChange={(e) => setNewWorkout({...newWorkout, name: e.target.value})}
                            required
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Description</label>
                        <input 
                            className="w-full bg-slate-800/50 border border-slate-700 p-3 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none transition" 
                            placeholder="Optional details..." 
                            value={newWorkout.description}
                            onChange={(e) => setNewWorkout({...newWorkout, description: e.target.value})}
                        />
                    </div>
                    <button className="mt-2 w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold py-3 rounded-lg hover:from-blue-500 hover:to-blue-400 shadow-lg shadow-blue-500/20 transition-all">
                        + Add Workout
                    </button>
                </form>
            </div>

            {/* 2. Create Routine Form */}
            <div className="bg-slate-900/50 backdrop-blur-xl p-8 rounded-2xl border border-slate-800 shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 font-bold">2</div>
                    <h2 className="text-xl font-bold text-white">Create Routine</h2>
                </div>

                <form onSubmit={handleCreateRoutine} className="flex flex-col gap-4">
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Routine Name</label>
                        <input 
                            className="w-full bg-slate-800/50 border border-slate-700 p-3 rounded-lg text-white focus:ring-2 focus:ring-green-500 outline-none transition" 
                            placeholder="e.g. Morning Cardio" 
                            value={newRoutine.name}
                            onChange={(e) => setNewRoutine({...newRoutine, name: e.target.value})}
                            required
                        />
                    </div>
                    
                    {/* Workout Selector */}
                    <div className="space-y-1">
                         <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Select Exercises</label>
                        <div className="bg-slate-800/30 border border-slate-700 p-3 rounded-lg max-h-48 overflow-y-auto space-y-2 custom-scrollbar">
                            {workouts.length === 0 && <p className="text-sm text-slate-500 text-center py-4">No workouts available yet.</p>}
                            
                            {workouts.map(w => (
                                <label key={w.id} className="flex items-center gap-3 cursor-pointer hover:bg-slate-800 p-2 rounded-md transition group">
                                    <input 
                                        type="checkbox" 
                                        className="w-5 h-5 rounded border-slate-600 text-green-500 focus:ring-green-500 focus:ring-offset-slate-900 bg-slate-700"
                                        checked={newRoutine.workouts.includes(w.id)}
                                        onChange={() => toggleWorkoutSelection(w.id)}
                                    />
                                    <span className="text-sm font-medium text-slate-300 group-hover:text-white">{w.name}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <button className="mt-2 w-full bg-gradient-to-r from-green-600 to-emerald-500 text-white font-bold py-3 rounded-lg hover:from-green-500 hover:to-emerald-400 shadow-lg shadow-green-500/20 transition-all">
                        Create Routine
                    </button>
                </form>
            </div>
          </div>

          {/* === DISPLAY DATA SECTION === */}
          <div className="grid md:grid-cols-2 gap-8">
            
            {/* Workouts List */}
            <div>
              <h3 className="text-xl font-bold text-slate-200 mb-4 flex items-center gap-2">
                <span className="w-2 h-8 bg-blue-500 rounded-full"></span>
                Workouts Library
              </h3>
              <ul className="space-y-4">
                {workouts.map((w) => (
                  <li key={w.id} className="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-md hover:border-blue-500/50 transition duration-300 group">
                    <div className="font-bold text-lg text-white group-hover:text-blue-400 transition">{w.name}</div>
                    <div className="text-slate-400 text-sm mt-1">{w.description || "No description"}</div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Routines List */}
            <div>
              <h3 className="text-xl font-bold text-slate-200 mb-4 flex items-center gap-2">
                 <span className="w-2 h-8 bg-green-500 rounded-full"></span>
                 My Routines
              </h3>
              {routines.length === 0 && <p className="text-slate-500 italic">No routines created yet.</p>}
              <ul className="space-y-4">
                {routines.map((r) => (
                  <li key={r.id} className="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-md hover:border-green-500/50 transition duration-300 relative overflow-hidden">
                    <div className="relative z-10">
                        <div className="flex justify-between items-start mb-2">
                            <div className="font-bold text-lg text-white">{r.name}</div>
                            <span className="bg-green-900/50 text-green-400 text-xs px-2 py-1 rounded border border-green-800">
                                {r.workouts.length} exercises
                            </span>
                        </div>
                        <p className="text-slate-400 text-sm mb-3">{r.description}</p>
                        
                        <div className="flex flex-wrap gap-2">
                            {r.workouts.map(rw => (
                                <span key={rw.id} className="bg-slate-700 text-slate-300 text-xs px-2 py-1 rounded-md">
                                    {rw.name}
                                </span>
                            ))}
                        </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}