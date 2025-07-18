
import React from "react";
import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from "react-router-dom";

import HomePage from "./Pages/HomePage";
import MainLayout from "./Layout/MainLayout";
import JobsPage from "./Pages/JobsPage";
import NotFound from "./Pages/NotFound";
import Job, {jobLoader} from "./Pages/Job";
import AddJobs from "./Pages/AddJobs";
import EditJobPage from "./Pages/EditJobPage";


const App = () => {

  // Adds Job
  const addJob = async (newJob) => {
    // console.log(newJob)
    const request = await fetch("http://localhost:8000/jobs", {
       method: "POST",
       headers: {
        "Content-Type": "application/json"
       },
       body: JSON.stringify(newJob)
    })
  }

  // Delete Jobs

  const deleteJob = async (id) => {
    // console.log("Delete ID", id)
    const request = await fetch(`http://localhost:8000/jobs/${id}`, {
       method: "DELETE",
    })
  }


  //Edit Jobs

  const editJobs = async (edited, id) => {
    const request = await fetch(`http://localhost:8000/jobs/${id}`, {
       method: "PUT",
       headers: {
        "Content-Type": "application/json"
       },
       body: JSON.stringify(edited)
    })
  }
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage/>} />
        <Route path="/jobs" element={<JobsPage/>} />
        <Route path="*" element={<NotFound/>} />
        <Route path="/jobs/:id" element={<Job deleteJobs={deleteJob}/>} loader={jobLoader} />
        <Route path="/add-job" element={<AddJobs addJobSubmit={addJob}/>}/>
        <Route path="/edit-job/:id" element= {<EditJobPage editJob={editJobs}/>} loader={jobLoader}/>
    </Route>
    )
);
  return <RouterProvider router= {router}/>
};

export default App;



/*

import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import HomeCards from "./Components/HomeCards";
import JobListings from "./Components/JobListings";
import Footer from "./Components/Footer";

*/

/*



*/