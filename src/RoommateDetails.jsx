import React from 'react';
import { Link, useLoaderData } from 'react-router';

const RoommateDetails = () => {
    const roommate = useLoaderData();
    const {title,location,rent,roomType,availability ,description,contact,email,userName } = roommate;
    return (
        <div className="h-10/12 flex items-center justify-center bg-gray-900 px-4 py-10">
            <div className="w-full max-w-2xl bg-gray-800 text-white rounded-lg shadow-xl p-8 space-y-6">
                <h2 className="text-3xl font-bold text-center text-violet-400">
                    {title}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm sm:text-base">
                    <p>
                        <span className="font-semibold text-gray-300">
                            📍 Location:
                        </span>{' '}
                        {location}
                    </p>
                    <p>
                        <span className="font-semibold text-gray-300">
                            💰 Rent:
                        </span>{' '}
                        ৳{rent}
                    </p>
                    <p>
                        <span className="font-semibold text-gray-300">
                            🛏️ Room Type:
                        </span>{' '}
                        {roomType}
                    </p>
                    <p>
                        <span className="font-semibold text-gray-300">
                            📅 Availability:
                        </span>{' '}
                        <span
                            className={
                                availability === 'available'
                                    ? 'text-green-400'
                                    : 'text-red-400'
                            }>
                            {availability}
                        </span>
                    </p>
                </div>

                <div>
                    <h3 className="font-semibold text-gray-300 mb-1">
                        🧬 Lifestyle Preferences:
                    </h3>
                </div>

                <div>
                    <h3 className="font-semibold text-gray-300 mb-1">
                        📄 Description:
                    </h3>
                    <p className="text-gray-200">{description}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm sm:text-base">
                    <p>
                        <span className="font-semibold text-gray-300">
                            📞 Contact:
                        </span>{' '}
                        {contact}
                    </p>
                    <p>
                        <span className="font-semibold text-gray-300">
                            📧 Email:
                        </span>{' '}
                        <span className="text-gray-400 italic">{email}</span>
                    </p>
                    <p>
                        <span className="font-semibold text-gray-300">
                            👤 Posted by:
                        </span>{' '}
                        {userName}
                    </p>
                </div>

                <div className="text-center mt-6">
                    <button className="bg-violet-600 hover:bg-violet-700 text-white px-6 py-2 rounded-md transition duration-300">
                        <Link to="/browseListing">Back to Listing</Link>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RoommateDetails;