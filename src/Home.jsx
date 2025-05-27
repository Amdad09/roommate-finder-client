import React, { use, useState } from 'react';
import { useLoaderData } from 'react-router';
import RoommateCard from './RoommateCard';
import BannerSlider from './BannerSlider';
import ServiceSecion from './ServiceSecion';
import Faq from './Faq';
import { AuthContext } from './contexts/AuthContext';

const Home = () => {
    const initialRoommate = useLoaderData();
    const { loading } = use(AuthContext);
    const [roommates, setRoommates] = useState(initialRoommate);

    return (
        <div className="bg-gray-100 min-h-screen flex flex-col">
            <div className="w-full">
                <BannerSlider></BannerSlider>
            </div>
            <div className="bg-white dark:bg-gray-900 pb-20">
                <div className="text-center my-12">
                    <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
                        Find Your Ideal Roommate
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
                        Discover verified listings tailored to your needs. From
                        budget rooms to premium shared spaces — explore your
                        options and connect with real people.
                    </p>
                </div>
                {loading ? (
                    <div
                        className="flex min-h-screen justify-center items-center dark:bg-gray-900 bg-white dark:text-white
            ">
                        <span className="loading loading-dots loading-xl "></span>
                    </div>
                ) : (
                    <div className="space-y-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 lg:gap-4 px-4 lg:px-6 xl:gap-10 lg:space-y-0">
                        {roommates.map((roommate) => (
                            <RoommateCard
                                key={roommate._id}
                                roommate={roommate}
                                roommates={roommates}
                                setRoommates={setRoommates}></RoommateCard>
                        ))}
                    </div>
                )}
            </div>

            <ServiceSecion></ServiceSecion>
            <Faq></Faq>
        </div>
    );
};

export default Home;
