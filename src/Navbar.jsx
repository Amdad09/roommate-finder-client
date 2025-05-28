import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import './Navbar.css';
import { AuthContext } from './contexts/AuthContext';
import ThemeToggle from './ThemeToggle';
import logo from '../src/assets/RM logo.png';

const Navbar = () => {
    const { user, signOutUser } = use(AuthContext);
    // console.log(user);

    const handleSignOut = () => {
        signOutUser()
            .then(() => {
                console.log('Sign out success');
            })
            .catch((error) => {
                console.log(error);
            });
    };

    const links = (
        <>
            
            <li>
                <NavLink to="/">Home</NavLink>
            </li>
            <li>
                <NavLink to="/addRoommate">Add to Find Roommate</NavLink>
            </li>
            <li>
                <NavLink to="/browseListing">Browse Listing</NavLink>
            </li>
            <li>
                <NavLink to="/myListing">My Listings</NavLink>
            </li>
        </>
    );
    return (
        <div className="fixed top-0 left-0 w-full z-50">
            <div className="navbar bg-white border-gray-200 py-2.5 dark:bg-gray-900">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div
                            tabIndex={0}
                            role="button"
                            className="btn btn-ghost lg:hidden">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor">
                                {' '}
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h8m-8 6h16"
                                />{' '}
                            </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            {links}
                        </ul>
                    </div>

                    <Link className="md:flex items-center hidden" to="/">
                        <img className="w-12 h-12" src={logo} alt="logo" />
                        <h3
                            to="/"
                            className=" text-xl font-bold whitespace-nowrap dark:text-white">
                            oxYgen
                        </h3>
                    </Link>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">{links}</ul>
                </div>

                <div className="navbar-end ">
                    {user ? (
                        <>
                            {/* <p className="dark:text-white text-black">{}</p> */}
                            <img
                                title={user?.displayName}
                                className="w-10 cursor-pointer h-10 rounded-full"
                                src={user?.photoURL}
                                alt="photo"
                            />

                            <Link
                                to="/"
                                onClick={handleSignOut}
                                className="btn mx-3 bg-violet-600 hover:bg-violet-700 text-white">
                                Sign Out
                            </Link>
                        </>
                    ) : (
                        <div className='flex'>
                            <Link
                                to="/signUp"
                                className="btn mr-2 bg-violet-600 hover:bg-violet-700 text-white">
                                Sign Up
                            </Link>
                            <Link
                                to="/signIn"
                                className="btn mr-12 md:mr-5 bg-violet-600 hover:bg-violet-700 text-white">
                                Sign In
                            </Link>
                        </div>
                    )}
                    <div className='text-[12px] md:text-[15px]'>
                        <ThemeToggle />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;

