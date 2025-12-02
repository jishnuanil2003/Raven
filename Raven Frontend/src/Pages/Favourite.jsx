import React from 'react'
import Navbar from '../Components/Navbar'
import Card from '../Components/Card'

const Favourite = () => {
  return (
    <div>
      <Navbar/>
      <div className="grid grid-cols-4 mx-12 gap-4">
        <Card/>
        <Card/>
        <Card/>
        <Card/>
        <Card/>
        <Card/>
        <Card/>
      </div>
    </div>
  )
}

export default Favourite
