import React from 'react';
import { Link } from 'react-router';
import Swal from 'sweetalert2';

const MyList = ({ roommate, roommates, setRoommates, index }) => {
    // console.log(roommate);
    const { _id, title, location, rent, roomType } = roommate;

    const handleDelete = (id) => {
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
                fetch(
                    `https://roommate-finder-server-five.vercel.app/roommates/${id}`,
                    {
                        method: 'DELETE',
                    },
                )
                    .then((res) => res.json())
                    .then((data) => {
                        if (data.deletedCount) {
                            Swal.fire({
                                title: 'Deleted!',
                                text: 'Roommate has been deleted.',
                                icon: 'success',
                            });
                            const remainingRoommate = roommates.filter(
                                (roommate) => roommate._id !== id,
                            );
                            setRoommates(remainingRoommate);
                        }
                    });
            }
        });
    };

    return (
        <tr>
            <td>{index + 1}</td>
            <td>
                <div className="flex items-center gap-3">
                    <div className="font-bold">{title}</div>
                </div>
            </td>

            <td>{location}</td>
            <td>{roomType}</td>
            <td>{rent}</td>

            <th>
                <Link to={`/updateRoommate/${_id}`}>
                    <button className="btn text-white btn-ghost bg-violet-600 btn-xs">
                        update
                    </button>
                </Link>
            </th>

            <th>
                <button
                    onClick={() => handleDelete(_id)}
                    className="btn text-white btn-ghost bg-red-500 btn-xs">
                    delete
                </button>
            </th>
        </tr>
    );
};

export default MyList;
