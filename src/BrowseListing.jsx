import React from 'react';
import { useLoaderData } from 'react-router';
import RoommateData from './RoommateData';

const BrowseListing = () => {
    const roommates = useLoaderData();
    console.log(roommates);
    // const { title,address,contact, } = roommate;
    return (
        <div className="overflow-x-auto bg-white py-4 lg:py-12 px-4 lg:px-6  dark:bg-gray-900 text-gray-900 dark:text-white">
            <table className="table">
                {/* head */}
                <thead className="text-gray-900 dark:text-white ">
                    <tr className="border-b-gray-600">
                        <th>Item</th>
                        <th className="">Title</th>
                        <th>Description</th>
                        <th>Location</th>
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