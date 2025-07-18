import React from 'react'
import { FaExclamationTriangle } from 'react-icons/fa'
import { Link } from "react-router-dom"

const NotFound = () => {
  return (
    <section className = "text-center flex justify-center items-center flex-col h-[300px]">
        <FaExclamationTriangle className = "text-red-600 mb-4 text-7xl" />
        <h2 className ="text-3xl">404 Page not Found</h2>
        <p>There is no such page currently</p>
        <Link className="text-white bg-indigo-700 hover:bg-indigo-900 rounded-lg px-2 py-3 mt-2" to="/">
            Back to HomePage
        </Link>

    </section>
  )
}

export default NotFound