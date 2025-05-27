import { use, useEffect, useState } from 'react';
import { AuthContext } from './contexts/AuthContext';
import MyList from './MyList';
import { Link } from 'react-router';

const MyListing = () => {
    const { user } = use(AuthContext);
    // const roommates = useLoaderData();
    // console.log(roommates);
    const [roommates, setRoommates] = useState([]);

    useEffect(() => {
        if (user) {
            fetch(
                `https://roommate-finder-server-five.vercel.app/userEmail/${user.email}`,
                {
                    method: 'GET',
                },
            )
                .then((res) => res.json())
                .then((data) => {
                    setRoommates(data);
                });
        }
    }, [user]);

    return (
        <div className="overflow-x-auto bg-white pt-4 lg:pt-12 px-4 lg:px-6 dark:bg-gray-900 pb-4 lg:pb-40 text-gray-900 dark:text-white">
            {roommates.length > 0 ? (
                <table className="table">
                    {/* head */}
                    <thead className="text-gray-900 dark:text-white ">
                        <tr className="border-b-gray-300 dark:border-b-gray-600">
                            <th>Item</th>
                            <th className="">Title</th>
                            <th>Location</th>
                            <th>Room</th>
                            <th>Rent</th>
                            <th></th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {roommates.map((roommate, index) => (
                            <MyList
                                key={index}
                                roommate={roommate}
                                roommates={roommates}
                                setRoommates={setRoommates}
                                index={index}></MyList>
                        ))}
                    </tbody>
                </table>
            ) : (
                <div className="text-center mt-20">
                    <h2 className="text-2xl font-semibold mb-4">
                        😕 No Listings Found
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300">
                        You haven't added any roommates yet. <br />
                        Click on "Add Roommate" to get started!
                    </p>
                    <button
                        rel="noopener noreferrer"
                        className="bg-violet-600 mt-5 hover:bg-violet-700 px-6 py-3 rounded-md font-semibold text-white transition">
                        <Link to="/addRoommate">Add Roommate</Link>
                    </button>
                </div>
            )}
        </div>
    );
};

export default MyListing;
