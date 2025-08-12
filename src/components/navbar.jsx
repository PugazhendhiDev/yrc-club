import React, { useState } from 'react';
import logo from "../assets/logo.svg"
import ritLogo from "../assets/ritLogo.png";
import { Link } from 'react-router';
import { Menu, X } from 'lucide-react';

function Navbar() {
    const [isMenuClicked, setIsMenuClicked] = useState(false);
    return (
        <>
            <div className='bg-white bg-opacity-80 backdrop-blur-md fixed flex justify-between items-center w-full h-20 z-50 md:pl-10 md:pr-10 pl-4 pr-4'>
                <a className='flex gap-2 justify-center items-center' href="/">
                    <img className='md:w-16 w-14 pr-2 border-r-2 border-r-red-700' src={logo} />
                    <img className='md:h-12 h-10' src={ritLogo} />
                </a>
                <div className='md:flex justify-center items-center gap-10 hidden'>
                    <Link className='text-lg text-gray-500 hover:text-red-700 cursor-pointer font-bold' to={"/"}>Home</Link>
                    <Link className='text-lg text-gray-500 hover:text-red-700 cursor-pointer font-bold' to={"/about"}>About</Link>
                    <Link className='text-lg text-gray-500 hover:text-red-700 cursor-pointer font-bold' to={"/our-team"}>Our Team</Link>
                    <Link className='text-lg text-gray-500 hover:text-red-700 cursor-pointer font-bold' to={"/events"}>Events</Link>
                    <Link className='bg-red-700 text-white hover:bg-red-800 px-4 py-2 text-center rounded-2xl text-lg cursor-pointer font-bold' to={"/donor-registration"}>Donate</Link>
                </div>

                <div className='md:hidden'>
                    {isMenuClicked ? <X className='cursor-pointer' color='#6b7280' onClick={() => setIsMenuClicked(false)} /> : <Menu className='cursor-pointer' color='#6b7280' onClick={() => setIsMenuClicked(true)} />}
                </div>
            </div>

            {isMenuClicked && <div className='flex flex-col w-full h-screen bg-neutral-100 z-40 fixed justify-center items-center gap-20 md:hidden'>
                <Link className='text-lg text-gray-500 hover:text-red-700 cursor-pointer font-bold' to={"/"} onClick={() => setIsMenuClicked(false)}>Home</Link>
                <Link className='text-lg text-gray-500 hover:text-red-700 cursor-pointer font-bold' to={"/about"} onClick={() => setIsMenuClicked(false)}>About</Link>
                <Link className='text-lg text-gray-500 hover:text-red-700 cursor-pointer font-bold' to={"/our-team"} onClick={() => setIsMenuClicked(false)}>Our Team</Link>
                <Link className='text-lg text-gray-500 hover:text-red-700 cursor-pointer font-bold' to={"/events"} onClick={() => setIsMenuClicked(false)}>Events</Link>
                <Link className='bg-red-700 text-white hover:bg-red-800 px-4 py-2 text-center rounded-2xl text-lg cursor-pointer font-bold' to={"/donor-registration"} onClick={() => setIsMenuClicked(false)}>Donate</Link>
            </div>}
        </>
    );
}

export default Navbar;