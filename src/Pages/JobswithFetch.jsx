import React from 'react'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import {ClockLoader}  from 'react-spinners'

const Job = () => {
    const { id } = useParams();
    const [job, setJob] = useState(null)
    const [loading, setLoading] = useState(true)
    
    useEffect(()=> {
        const fetchJob = async () => {
            try {
                const response = await(fetch(`http://localhost:8000/jobs/${id}`))
                const data = await response.json()
                // Then set the jobs to the data by using the setJob
                setJob(data)
            }
            catch (error) {
                console.log("Error Fetching the Data", error)              
            }
            finally {
                setLoading(false)
            }
        }
        fetchJob()
    }, [])

    return (
        loading ? 
        <div className = "flex justify-center items-center"> 
            <ClockLoader 
            color='#000000'
            loading={loading}
            size={100}
            aria-label='Loading ...'
            />
        </div>
        :
        <>
            <h1>{job.title}</h1>
        </>
    )
}

export default Job