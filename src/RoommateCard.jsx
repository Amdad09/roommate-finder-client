import React from 'react';
import { Link } from 'react-router';
import Swal from 'sweetalert2';

const RoommateCard = ({ roommate }) => {
    const { _id, title, location, rent, roomType, description } = roommate;
    // const handleDeleteRoommate = (id) => {
    //     Swal.fire({
    //         title: 'Are you sure?',
    //         text: "You won't be able to revert this!",
    //         icon: 'warning',
    //         showCancelButton: true,
    //         confirmButtonColor: '#3085d6',
    //         cancelButtonColor: '#d33',
    //         confirmButtonText: 'Yes, delete it!',
    //     }).then((result) => {
    //         if (result.isConfirmed) {
    //             fetch(`http://localhost:3000/roommates/${id}`, {
    //                 method: 'DELETE'
    //             })
    //                 .then(res => res.json())
    //                 .then(data => {
    //                     if (data.deletedCount) {
    //                         Swal.fire({
    //                                 title: 'Deleted!',
    //                                 text: 'Roommate has been deleted.',
    //                                 icon: 'success',
    //                         });
    //                         const remainingRoommate = roommates.filter(roommate => roommate._id !== id);
    //                         setRoommates(remainingRoommate);
    //                     }
    //             })

    //             //
    //         }
    //     });
    // };
    return (
        <div className="flex flex-col p-6 mx-auto w-auto lg:w-96 text-gray-900 bg-white border border-gray-100 rounded-lg shadow dark:border-gray-600 xl:p-8 dark:bg-gray-800 dark:text-white">
            <h2 className="text-center text-2xl font-semibold   mb-2">
                {title}
            </h2>

            <p className="text-center text-sm text-gray-600 dark:text-gray-300 line-clamp-2 mb-4">
                {description }
            </p>

            <div className="text-base text-gray-800 dark:text-gray-200 space-y-2 mb-5 leading-relaxed">
                <p className="flex items-center gap-2">
                    <span className="font-semibold">Location :</span>{' '}
                    {location}
                </p>
                <p className="flex items-center gap-2">
                     <span className="font-semibold">Rent :</span> ৳{rent}
                </p>
                <p className="flex items-center gap-2">
                    <span className="font-semibold">Room Type :</span>{' '}
                    {roomType}
                </p>
            </div>

            <div className="flex items-center justify-between mt-auto pt-4 border-t dark:border-gray-700">
                <span className="badge badge-success">Available</span>
                <Link
                    to={`/roommateDetails/${_id}`}
                    className="btn btn-sm border-none text-white text-sm bg-violet-600 hover:bg-violet-700">
                    See More
                </Link>
            </div>
        </div>
    );
};

export default RoommateCard;
