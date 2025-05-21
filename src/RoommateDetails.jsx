import React from 'react';
import { useLoaderData } from 'react-router';

const RoommateDetails = () => {
    const roommate = useLoaderData();
    const {title,location,rent,roomType,preference,description,contact,email,userName } = roommate;
    return (
        <div className="max-w-3xl mx-auto bg-white dark:bg-gray-900 shadow-lg rounded-2xl p-6 mt-10 space-y-4">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                {title}
            </h2>

            <div className="grid md:grid-cols-2 gap-4 text-gray-700 dark:text-gray-200">
                <div>
                    <p>
                        <span className="font-semibold">📍 Location:</span>{' '}
                        {location}
                    </p>
                    <p>
                        <span className="font-semibold">🏷️ Rent:</span> ৳{rent}
                    </p>
                    <p>
                        <span className="font-semibold">🛏️ Room Type:</span>{' '}
                        {roomType}
                    </p>
                    <p>
                        <span className="font-semibold">💬 Preferences:</span>{' '}
                        {preference}
                    </p>
                </div>

                <div>
                    <p>
                        <span className="font-semibold">📞 Contact:</span>{' '}
                        {contact}
                    </p>
                    <p>
                        <span className="font-semibold">📧 Email:</span> {email}
                    </p>
                    <p>
                        <span className="font-semibold">👤 Posted By:</span>{' '}
                        {userName}
                    </p>
                </div>
            </div>

            <div className="mt-4">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                    📝 Description
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                    {description}
                </p>
            </div>
        </div>
    );
};

export default RoommateDetails;