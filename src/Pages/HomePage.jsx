import React from 'react'
import Hero from "../Components/Hero";
import HomeCards from "../Components/HomeCards";
import JobListings from "../Components/JobListings";
import Footer from "../Components/Footer";


const HomePage = () => {
  return (
    <>
        <Hero />
        <HomeCards />
        <JobListings isHome = {true}/>
        <Footer />
    </>
  )
}

export default HomePage