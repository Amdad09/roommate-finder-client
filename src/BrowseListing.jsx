import React, { use } from 'react';
import { useLoaderData } from 'react-router';
import RoommateData from './RoommateData';
import { AuthContext } from './contexts/AuthContext';

const BrowseListing = () => {
    const { loading } = use(AuthContext);
    const roommates = useLoaderData();
    console.log(roommates);
    // const { title,address,contact, } = roommate;
    if (loading) {
        return (
            <div
                className="flex min-h-screen justify-center items-center dark:bg-gray-900 bg-white dark:text-white
            ">
                <span className="loading loading-dots loading-xl "></span>
            </div>
        );
    }
    return (
        <div className="overflow-x-auto bg-white py-4 lg:py-12 px-4 lg:px-6  dark:bg-gray-900 text-gray-900 dark:text-white">
            <table className="table">
                {/* head */}
                <thead className="text-gray-900 dark:text-white ">
                    <tr className="border-b-gray-600">
                        <th>Item</th>
                        <th className="">Title</th>
                        <th>Location</th>
                        <th>Room Type</th>
                        <th>Rent</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {
                        roommates.map((roommate,index)=><RoommateData key={index} roommate={roommate} index={index}></RoommateData>)
                    }
                </tbody>
               
            </table>
        </div>
    );
};

export default BrowseListing;