import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import RoommateCard from './RoommateCard';
import BannerSlider from './BannerSlider';
import ServiceSecion from './ServiceSecion';
import Faq from './Faq';

const Home = () => {
    const initialRoommate = useLoaderData();
    const [roommates, setRoommates] = useState(initialRoommate);
    return (
        <div className="bg-gray-100 min-h-screen flex flex-col">
            <div className="w-full">
                <BannerSlider></BannerSlider>
            </div>
            <div className="bg-white dark:bg-gray-900">
                <div className="w-11/12 mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-screen-xl px-4 py-8 lg:py-24 lg:px-6">
                    {roommates.map((roommate) => (
                        <RoommateCard
                            key={roommate._id}
                            roommate={roommate}
                            roommates={roommates}
                            setRoommates={setRoommates}></RoommateCard>
                    ))}
                </div>
            </div>

            <ServiceSecion></ServiceSecion>
            <Faq></Faq>
        </div>
    );
};

export default Home;
