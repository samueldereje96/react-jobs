import React from 'react'
import { useState } from 'react'
import { Link } from "react-router-dom"

const JobListing = ({job}) => {
    const [showFullDescription, setShowFullDescription] = useState(false)
    let description = job.description

    if (!showFullDescription) {
        description = description.substring(0, 90) + "..."
    }



  return (
    <div className="bg-white rounded-xl shadow-md relative">
        <div className="p-4">
            <div className="mb-6">
                <div className="text-gray-600 my-2">
                    { job.type }
                </div> 
                <div className = "text-xl font-bold">
                    { job.title }
                </div>
            </div>
            <div className="mb-5 text-justify">
                { description }
            </div>
            <button className = "text-indigo-500 mb-5 hover:text-indigo-600" onClick={()=> setShowFullDescription((prevState) => !prevState)}>
                {showFullDescription ? <h3>Show Less</h3> : <h3>Show More</h3>}            
                </button>
            <h3 className = "text-indigo-500 mb-2">
                { job.salary} / Year
            </h3>
            <div className="border border-gray-100 mb-5"></div>
            <div className= "flex flex-col lg:flex-row justify-between lg:items-center mb-4">
                <div className="text-orange-700">
                    <i className= "fa-solid fa-location-dot text-lg mr-2"></i>
                    {job.location}
                </div>
                <Link to= {`/jobs/${job.id}`} className = "h-[36px] bg-indigo-500 hover:bg-indigo600 text-white px-2 py-2 rounded-lg text-center text-sm">
                Read More
            </Link>
            </div>
        </div> 

    </div>
  )
}

export default JobListing