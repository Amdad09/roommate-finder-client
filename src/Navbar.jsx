import React from 'react';
import { Link, NavLink } from 'react-router';
import './Navbar.css'

const Navbar = () => {

    const links = (
        <div className="text-gray-300 bg-purple-700 rounded lg:bg-transparent lg:text-purple-700 lg:p-0 dark:text-gray-300 flex">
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
                <NavLink to="/myBooking">My Listings</NavLink>
            </li>
        </div>
    );
    return (
        <div className="fixed top-0 left-0 w-full z-50">
            <div className="navbar shadow-sm bg-white border-gray-200 py-2.5 dark:bg-gray-900">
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
                    <Link
                        to="/"
                        className=" text-xl font-semibold whitespace-nowrap dark:text-white">
                        oxYgen
                    </Link>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">{links}</ul>
                </div>

                <div className="navbar-end">
                    <Link
                        to="/signIn"
                        className="btn mr-5 bg-violet-600 hover:bg-violet-700 text-white">
                        Sign In
                    </Link>
                    <Link to="/signUp" className="btn">
                        Sign Up
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Navbar;