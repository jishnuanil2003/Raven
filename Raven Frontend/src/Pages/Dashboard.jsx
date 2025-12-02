import React from 'react'
import Navbar from '../Components/Navbar'
import Searchbar from '../Components/Searchbar'
import SearchResult from '../Components/SearchResult'
import Recommend from '../Components/Recommend'
import Footer from '../Components/Footer'

const Dashboard = () => {
  return (
   <div className="">
      <Navbar/>
      <Searchbar/>
      <SearchResult/>
      <Recommend/>
      <Footer/>
    </div>
  )
}

export default Dashboard
