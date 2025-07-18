import React from 'react'
import { NavLink } from "react-router-dom"


const Navbar = () => {
    const LinkState = ({ isActive }) => isActive 
                            ? "text-white bg-black hover:bg-gray-900 hover:text-white rounded-md px-3 py-2"
                            : "text-white  hover:bg-gray-900 hover:text-white rounded-md px-3 py-2"
  return (
    <nav className="bg-indigo-700 border-b border-indigo-500">
        <div className="mx-auto px-2 sm:px-4 lg:px-6">
            <div className="flex h-20 items-center justify-between">
                <div className = "flex flex-1 items-center justify-center md:items-stretch md:justify-start">
                    <NavLink className="flex flex-shrink-0 items-center mr-4" to="/">
                        <img src="src/assets/logo.png" alt="React Jobs" className="h-10 w-auto" />
                        <span className="hidden md:block text-white text-2xl font-bold ml-2">
                        React Jobs
                        </span>
                    </NavLink>
                    <div className="md:ml-auto">
                        <div className="flex space-x-2">
                            <NavLink to="/" className={LinkState}>
                            Home
                            </NavLink>
                            <NavLink to="/jobs" className={LinkState}>
                            Jobs
                            </NavLink>
                            <NavLink to="/add-job" className={LinkState}>
                            Add Job
                            </NavLink>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </nav>
  )
}

export default Navbar