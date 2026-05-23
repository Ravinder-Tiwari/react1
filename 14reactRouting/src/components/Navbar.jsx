import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex w-screen justify-between h-10 px-10 bg-amber-950 text-white'>
        <h2>Navbar</h2>
        <div className='flex gap-8'>
          <Link to='/' >Home</Link>
          <Link to='/about'>About Page</Link>
          <Link to='/product' >Product Page</Link>
        </div>
    </div>
  )
}

export default Navbar
