import React from 'react';
import { Link } from 'react-router';
import Swal from 'sweetalert2';

const RoommateCard = ({ roommate, roommates, setRoommates }) => {
    const { _id, title, location, rent, roomType } = roommate;
    const handleDeleteRoommate = (id) => {
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, delete it!',
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`http://localhost:3000/roommates/${id}`, {
                    method: 'DELETE'
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount) {
                            Swal.fire({
                                    title: 'Deleted!',
                                    text: 'Roommate has been deleted.',
                                    icon: 'success',
                            });
                            const remainingRoommate = roommates.filter(roommate => roommate._id !== id);
                            setRoommates(remainingRoommate);
                        }
                })

                //
            }
        });
    };
    return (
        <div>
            <div className="flex flex-col max-w-lg p-6 mx-auto text-center text-gray-900 bg-white border border-gray-100 rounded-lg shadow dark:border-gray-600 xl:p-8 dark:bg-gray-800 dark:text-white">
                <h2 className="text-xl font-bold text-primary">{title}</h2>
                <p className="text-gray-600">Location: {location}</p>
                <p className="text-gray-600">Rent: ৳{rent}</p>
                <p className="text-gray-600">Room Type: {roomType}</p>

                {/* <div className="flex gap-2 flex-wrap">
                    <span className="badge badge-outline">No Smoking</span>
                    <span className="badge badge-outline">Pet Friendly</span>
                    <span className="badge badge-outline">Night Owl</span>
                </div>

                <p className="text-gray-500 text-sm line-clamp-2">
                    A cozy shared room in the heart of Banani. Fully furnished
                    with fast WiFi and all amenities...
                </p>

                <div className="flex justify-between items-center text-sm text-gray-500">
                    <p>👤 John Doe</p>
                    <p>📧 john@example.com</p>
                </div> */}

                <div className="flex justify-between items-center mt-3">
                    <span className="badge badge-success">Available</span>
                    <div>
                        <button
                            onClick={() => handleDeleteRoommate(_id)}
                            className="btn btn-sm btn-outline mr-3">
                            Delete
                        </button>

                        <Link
                            to={`/updateRoommate/${_id}`}
                            className="btn btn-sm btn-outline">
                            Update
                        </Link>
                        <Link
                            to={`/roommateDetails/${_id}`}
                            className="btn btn-sm btn-outline">
                            See More
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RoommateCard;
