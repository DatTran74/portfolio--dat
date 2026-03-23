import React from 'react'
import ThemeToggle from '../components/ThemeToggle'
import StarBackground from '../components/StarBackground'
import NavBar from '../components/NavBar'

const Home = () => {
  return (
    <div className='min-h-screen bg-background text-foreground overflow-x-hidden'>
         {/*Theme toggle button*/}
         <ThemeToggle />
         <StarBackground />
         <NavBar /> 
        

         {/*Background effect*/}

          {/*Navbar*/}
    </div>

   
  )
}

export default Home