import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import RoommateCard from './RoommateCard';

const Home = () => {
    const initialRoommate = useLoaderData();
    const [roommates, setRoommates] = useState(initialRoommate);
    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {roommates.map((roommate) => (
                    <RoommateCard
                        key={roommate._id}
                        roommate={roommate} roommates={roommates} setRoommates={setRoommates}></RoommateCard>
                ))}
            </div>
        </div>
    );
};

export default Home;
