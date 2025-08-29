import React from 'react'
import bgimage from '../assets/background1.jpg'

export default function Background() {
  return (
   
    <div
      className="fixed inset-0 w-full h-full bg-cover bg-center -z-10"
      style={{ backgroundImage: `url(${bgimage})` }}
    />
  )
}

