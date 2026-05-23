import React from 'react'
import { Link } from 'react-router'

const Navbar = () => {
    return (
        <div className='flex w-full justify-between px-6 bg-red-700 py-4 text-white'>
            <div>
                FLIXNET
            </div>
            <div className='flex justify-around w-1/4'>
                <Link to="/">Home</Link>
                <Link to="/explore">Explore</Link>
                <Link to="/movies">Movies</Link>
                <Link to="/myList">Mylist</Link>
                <Link to="/contact">Contact</Link>
            </div>

        </div>
    )
}

export default Navbar
