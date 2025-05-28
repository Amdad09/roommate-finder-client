import React, { use } from 'react';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';
import { AuthContext } from './contexts/AuthContext';

const UpdateRoommate = () => {
    const { user } = use(AuthContext);
    const roommate = useLoaderData();
    const {
        _id,
        title,
        location,
        rent,
        roomType,
        preference,
        description,
        contact,
        availability,
    } = roommate;

    const handleRoommateUpdate = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const newRoommate = Object.fromEntries(formData.entries());
        console.log(newRoommate);
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, update it!',
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(
                    `https://roommate-finder-server-five.vercel.app/roommates/${_id}`,
                    {
                        method: 'PUT',
                        headers: {
                            'content-type': 'application/json',
                        },
                        body: JSON.stringify(newRoommate),
                    },
                )
                    .then((res) => res.json())
                    .then((data) => {
                        console.log(data);
                    });
                Swal.fire({
                    title: 'Updated!',
                    text: 'Your file has been updated.',
                    icon: 'success',
                });
            }
        });
    };

    return (
        <div className="py-4 lg:py-12 px-4 lg:px-6 bg-white dark:bg-gray-900">
            <div className="mx-auto text-center mb-12 w-2/3 ">
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Update Roommate!
                </h3>
            </div>
            <div>
                <form onSubmit={handleRoommateUpdate}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {/* Title */}
                        <fieldset className="fieldset bg-gray-50 dark:bg-gray-800 border-violet-600 rounded-box w-full border p-4">
                            <label className="label text-gray-900 text-base dark:text-white font-medium">
                                Title
                            </label>
                            <input
                                type="text"
                                name="title"
                                defaultValue={title}
                                className="input w-full"
                                placeholder="e.g., Looking for a roommate in NYC"
                            />
                        </fieldset>

                        {/* Location */}
                        <fieldset className="fieldset bg-gray-50 dark:bg-gray-800 border-violet-600 rounded-box w-full border p-4">
                            <label className="label text-gray-900 text-base dark:text-white font-medium">
                                Location
                            </label>
                            <input
                                type="text"
                                defaultValue={location}
                                name="location"
                                className="input w-full"
                                placeholder="Enter city or area"
                            />
                        </fieldset>

                        {/* Rent Amount */}
                        <fieldset className="fieldset bg-gray-50 dark:bg-gray-800 border-violet-600 rounded-box w-full border p-4">
                            <label className="label text-gray-900 text-base dark:text-white font-medium">
                                Rent Amount
                            </label>
                            <input
                                type="number"
                                defaultValue={rent}
                                name="rent"
                                className="input w-full"
                                placeholder="Enter monthly rent in BDT"
                            />
                        </fieldset>

                        {/* Room Type */}
                        <fieldset className="fieldset bg-gray-50 dark:bg-gray-800 border-violet-600 rounded-box w-full border p-4">
                            <label className="label text-gray-900 text-base dark:text-white font-medium">
                                Room Type
                            </label>
                            <input
                                type="text"
                                name="roomType"
                                defaultValue={roomType}
                                className="input w-full"
                                placeholder="e.g., Single, Shared"
                            />
                        </fieldset>

                        {/* Lifestyle Preferences */}
                        <fieldset className="fieldset bg-gray-50 dark:bg-gray-800 border-violet-600 rounded-box w-full border p-4">
                            <label className="label text-gray-900 text-base dark:text-white font-medium">
                                Lifestyle Preferences
                            </label>
                            <input
                                type="text"
                                name="preferences"
                                defaultValue={preference}
                                className="input w-full"
                                placeholder="e.g., No Smoking, Pet Friendly"
                            />
                        </fieldset>

                        {/* Description */}
                        <fieldset className="fieldset bg-gray-50 dark:bg-gray-800 border-violet-600 rounded-box w-full border p-4 ">
                            <label className="label text-gray-900 text-base dark:text-white font-medium">
                                Description
                            </label>
                            <textarea
                                name="description"
                                defaultValue={description}
                                className="textarea w-full"
                                placeholder="Describe the room and preferences..."></textarea>
                        </fieldset>

                        {/* Contact Info */}
                        <fieldset className="fieldset bg-gray-50 dark:bg-gray-800 border-violet-600 rounded-box w-full border p-4">
                            <label className="label text-gray-900 text-base dark:text-white font-medium">
                                Contact Info
                            </label>
                            <input
                                type="number"
                                name="contact"
                                defaultValue={contact}
                                className="input w-full"
                                placeholder="Phone or social link"
                            />
                        </fieldset>

                        {/* Availability */}
                        <fieldset className="fieldset bg-gray-50 dark:bg-gray-800 border-violet-600 rounded-box w-full border p-4">
                            <label className="label text-gray-900 text-base dark:text-white font-medium">
                                Availability
                            </label>
                            <select
                                name="availability"
                                defaultValue={availability}
                                className="select w-full">
                                <option value="available">Available</option>
                                <option value="not-available">
                                    Not Available
                                </option>
                            </select>
                        </fieldset>

                        {/* User Email (Read Only) */}
                        <fieldset className="fieldset bg-gray-50 dark:bg-gray-800 border-violet-600 rounded-box w-full border p-4">
                            <label className="label text-gray-900 text-base dark:text-white font-medium">
                                User Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                className="input w-full"
                                readOnly
                                defaultValue={user?.email}
                            />
                        </fieldset>

                        {/* User Name (Read Only) */}
                        <fieldset className="fieldset bg-gray-50 dark:bg-gray-800 border-violet-600 rounded-box w-full border p-4">
                            <label className="label text-gray-900 text-base dark:text-white font-medium">
                                User Name
                            </label>
                            <input
                                type="text"
                                name="userName"
                                className="input w-full"
                                readOnly
                                defaultValue={
                                    user?.displayName || 'user@gmail.com'
                                }
                            />
                        </fieldset>
                    </div>

                    <input
                        type="submit"
                        className="bg-violet-600 hover:bg-violet-700 px-6 py-3 rounded-md font-semibold text-white transition w-full mt-6"
                        value="Update"
                    />
                </form>
            </div>
        </div>
    );
};

export default UpdateRoommate;
