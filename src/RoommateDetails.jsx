import React, { use, useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import { AuthContext } from './contexts/AuthContext';

const RoommateDetails = () => {
    const { user } = use(AuthContext);
    const roommate = useLoaderData();
    const {
        title,
        location,
        rent,
        roomType,
        availability,
        description,
        contact,
        email,
        userName,
        preferences,
    } = roommate;

    const [likes, setLikes] = useState(0);

    const handleLike = () => {
        if (user?.email !== email) {
            setLikes(likes + 1);
            
        }
    };
    return (
        <div className="h-10/12 flex items-center justify-center dark:bg-gray-900 bg-gray-50 px-4 py-10">
            <div className="w-full max-w-2xl dark:bg-gray-800 dark:text-white text-gray-800 bg-white rounded-lg shadow-xl p-8 space-y-6">
                <div className="mb-4 flex justify-center items-center gap-3 text-xl font-semibold text-green-600 dark:text-green-400">
                    {likes > 0 ? (
                        <>{likes} people interested in</>
                    ) : (
                        <>Be the first to like this</>
                    )}
                </div>

                <h2 className="text-3xl font-bold text-center text-violet-600 dark:text-violet-400">
                    {title}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm sm:text-base">
                    <p>
                        <span className="font-semibold text-gray-600 dark:text-gray-300">
                            📍 Location:
                        </span>{' '}
                        {location}
                    </p>
                    <p>
                        <span className="font-semibold text-gray-600 dark:text-gray-300">
                            💰 Rent:
                        </span>{' '}
                        ৳{rent}
                    </p>
                    <p>
                        <span className="font-semibold text-gray-600 dark:text-gray-300">
                            🛏️ Room Type:
                        </span>{' '}
                        {roomType}
                    </p>
                    <p>
                        <span className="font-semibold text-gray-600 dark:text-gray-300">
                            📅 Availability:
                        </span>{' '}
                        <span
                            className={
                                availability === 'available'
                                    ? 'text-green-600 dark:text-green-400'
                                    : 'text-red-600 dark:text-red-400'
                            }>
                            {availability}
                        </span>
                    </p>
                </div>

                <div>
                    <h3 className="font-semibold text-gray-600 dark:text-gray-300 mb-1">
                        🧬 Lifestyle Preferences:
                        <span className="text-gray-500 font-normal">
                            {' '}
                            {preferences}
                        </span>
                    </h3>
                </div>

                <div>
                    <h3 className="font-semibold text-gray-600 dark:text-gray-300 mb-1">
                        📄 Description:
                    </h3>
                    <p className="text-gray-500 dark:text-gray-200 ">
                        {description}
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm sm:text-base">
                    {/* <p>
                        <span className="font-semibold text-gray-600 dark:text-gray-300">
                            📞 Contact:
                        </span>{' '}
                        {contact}
                    </p> */}
                    <p>
                        <span className="font-semibold text-gray-600 dark:text-gray-300">
                            📧 Email:
                        </span>{' '}
                        <span className="text-gray-400 italic">{email}</span>
                    </p>
                    <p>
                        <span className="font-semibold text-gray-600 dark:text-gray-300">
                            👤 Posted by:
                        </span>{' '}
                        {userName}
                    </p>
                </div>
                <div className="mt-2 lg:mt-12 flex justify-between items-start">
                    <div>
                        <button
                            onClick={handleLike}
                            className="px-2 md:px-4 py-2 rounded-md text-white cursor-pointer font-semibold transition duration-300 bg-pink-600 hover:bg-pink-700">
                            💖 Like ({likes})
                        </button>
                        {likes > 0 && (
                            <p className="mt-2">
                                <span className="font-semibold text-gray-600 dark:text-gray-300">
                                    📞 Contact:
                                </span>{' '}
                                {contact}
                            </p>
                        )}
                    </div>

                    <button className="bg-violet-600 hover:bg-violet-700 text-white px-2 md:px-6 py-2 rounded-md transition duration-300">
                        <Link to="/browseListing">Back to Listing</Link>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RoommateDetails;