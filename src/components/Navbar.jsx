import React from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../assets/logo.png'
import "./Home.css"

const Navbar = () => {
    return (
        <div
            id='nav-container'
            className='flex font-bold flex-row gap-4  text-white place-content-evenly'>
            <NavLink
                to="/"
                className=" hover:not-focus:text-gray-400"
            >
                <div id='logo-container' className='flex justify-items-start gap-2 flex-s'>
                    <img src={logo} width="50px" />
                    <h2 className='font-bold'>Content Paste</h2>
                </div>
            </NavLink>
            <NavLink
                to="/"
                className=" hover:not-focus:text-gray-400"
            >
                Home
            </NavLink>
            <NavLink
                to="/pastes"
                className=" hover:not-focus:text-gray-400"
            >
                Pastes
            </NavLink>
        </div>
    )
}

export default Navbar