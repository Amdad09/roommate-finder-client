import React from 'react';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';

const UpdateRoommate = () => {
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

    const handleRoommateUpdate = e => {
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
                fetch(`http://localhost:3000/roommates/${_id}`, {
                    method: 'PUT',
                    headers: {
                        'content-type':'application/json'
                    },
                    body:JSON.stringify(newRoommate)
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log(data);
                })
                Swal.fire({
                    title: 'Updated!',
                    text: 'Your file has been updated.',
                    icon: 'success',
                });
            }
        });

    }

    return (
        <div className="mt-12">
            <div className="mx-auto text-center mb-12 w-2/3 ">
                <h3 className="text-3xl font-bold">Update Roommate!</h3>
            </div>
            <div>
                <form onSubmit={handleRoommateUpdate}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {/* Title */}
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4">
                            <label className="label text-black font-medium">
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
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4">
                            <label className="label text-black font-medium">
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
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4">
                            <label className="label text-black font-medium">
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
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4">
                            <label className="label text-black font-medium">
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
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4">
                            <label className="label text-black font-medium">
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
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4 ">
                            <label className="label text-black font-medium">
                                Description
                            </label>
                            <textarea
                                name="description"
                                defaultValue={description}
                                className="textarea w-full"
                                placeholder="Describe the room and preferences..."></textarea>
                        </fieldset>

                        {/* Contact Info */}
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4">
                            <label className="label text-black font-medium">
                                Contact Info
                            </label>
                            <input
                                type="text"
                                name="contact"
                                defaultValue={contact}
                                className="input w-full"
                                placeholder="Phone or social link"
                            />
                        </fieldset>

                        {/* Availability */}
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4">
                            <label className="label text-black font-medium">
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
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4">
                            <label className="label text-black font-medium">
                                User Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                className="input w-full"
                                readOnly
                                defaultValue="user@example.com"
                            />
                        </fieldset>

                        {/* User Name (Read Only) */}
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4">
                            <label className="label text-black font-medium">
                                User Name
                            </label>
                            <input
                                type="text"
                                name="userName"
                                className="input w-full"
                                readOnly
                                defaultValue="John Doe"
                            />
                        </fieldset>
                    </div>

                    <input
                        type="submit"
                        className="w-full btn mt-5"
                        value="Update"
                    />
                </form>
            </div>
        </div>
    );
};

export default UpdateRoommate;