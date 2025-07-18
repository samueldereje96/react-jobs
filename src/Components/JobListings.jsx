import React from 'react'
// import jobs from "../jobs.json"
import { useState, useEffect } from 'react'
import JobListing from './JobListing'
import { MoonLoader } from 'react-spinners'

const JobListings = ( {isHome = false }) => {

    const [jobs, setJobs] = useState([]) // So this would create an empty array that will be filled later by the useEffect
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const response = await(fetch("http://localhost:8000/jobs"))
                const data = await response.json()
                // Then set the jobs to the data by using the setJobs
                setJobs(data)
            }
            catch (error) {
                console.log("Error Fetching the Data", error)
            }  
            finally {
                setLoading(false)
            }
        }
        fetchJobs()
    }, [])

    const jobList = isHome ? jobs.slice(0, 3) : jobs
    const title = "text-3xl font-bold text-indigo-500 mb-6 text-center"
    return (
        <section className="bg-blue-50 px-4 py-10">
            <div className="container-xl lg:container m-auto">
                <h2 className= {`${title}`}>
                    {isHome ? "Recent Jobs" : "Browse Jobs"}
                </h2>
                { loading ? 
                    <div className = "flex justify-center items-center"> 
                        <MoonLoader 
                        color='#000000'
                        loading={loading}
                        size={100}
                        aria-label='Loading ...'
                        // cssOverride={ override} so you can have a custom CSS 
                        />

                    </div>
                    : 
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {jobList.map((job) => (
                            <JobListing key = {job.id} job = {job} />  
                            ))}
                        </div>

                    </>
                    }

            </div>
        </section>
  )
}

export default JobListings