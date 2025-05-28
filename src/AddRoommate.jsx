import React, { use } from 'react';
import Swal from 'sweetalert2';
import { AuthContext } from './contexts/AuthContext';

const AddRoomMate = () => {
    const { user } = use(AuthContext);

    const handleRoommateAdd = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const newRoommate = Object.fromEntries(formData.entries());
        // console.log(newRoommate);

        fetch('https://roommate-finder-server-five.vercel.app/roommates', {
            method: 'POST',
            headers: {
                'content-type': 'application/json',
            },
            body: JSON.stringify(newRoommate),
        })
            .then((res) => res.json())
            .then((data) => {
                if (data.insertedId) {
                    Swal.fire({
                        position: 'top-end',
                        icon: 'success',
                        title: 'Roommate has been added',
                        showConfirmButton: false,
                        timer: 1500,
                    });
                    form.reset();
                }
            });
    };

    return (
        <div className="py-8 lg:py-16 bg-white dark:bg-gray-900">
            <div className="mx-auto text-center mb-12 w-full p-2 md:w-2/3">
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Need a Roommate? Let's Get You Listed!
                </h3>
                <p className="text-gray-500 sm:text-xl dark:text-gray-400 mt-3">
                    Add your details and publish your post in seconds. Finding a
                    roommate has never been this easy!
                </p>
            </div>
            <div className="px-4 lg:px-6">
                <form onSubmit={handleRoommateAdd}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {/* Title */}
                        <fieldset className="fieldset bg-gray-50 dark:bg-gray-800 border-violet-600 rounded-box w-full border p-4">
                            <label className="label text-gray-900 text-base dark:text-white font-medium">
                                Title
                            </label>
                            <input
                                type="text"
                                name="title"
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
                                defaultValue={user?.displayName}
                            />
                        </fieldset>
                    </div>

                    <input
                        type="submit"
                        className="bg-violet-600 hover:bg-violet-700 px-6 py-3 rounded-md font-semibold text-white transition w-full mt-6"
                        value="Add Roommate"
                    />
                </form>
            </div>
        </div>
    );
};

export default AddRoomMate;
