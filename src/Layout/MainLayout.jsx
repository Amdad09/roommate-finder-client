import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Navbar';
import Footer from '../Footer';

const MainLayout = () => {
    return (
        <div>
            <div className="pt-16">
                <Navbar></Navbar>
            </div>

            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default MainLayout;
