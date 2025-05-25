import { use, useEffect, useState } from "react";
import { AuthContext } from "./contexts/AuthContext";
import MyList from "./MyList";

const MyListing = () => {
    const { user } = use(AuthContext);
    // const roommates = useLoaderData();
    // console.log(roommates);
    const [roommates, setRoommates] = useState([]);

    useEffect(() => {
        if (user) {
            fetch(`http://localhost:3000/userEmail/${user.email}`, {
                method: 'GET',
            })
                .then((res) => res.json())
                .then((data) => {
                    setRoommates(data);
                });
        }
    },[user])
    
    return (
        <div className="overflow-x-auto bg-white py-4 lg:py-12 px-4 lg:px-6  dark:bg-gray-900 text-gray-900 dark:text-white">
            <table className="table">
                {/* head */}
                <thead className="text-gray-900 dark:text-white ">
                    <tr className="border-b-gray-600">
                        <th>Item</th>
                        <th className="">Title</th>
                        <th>Location</th>
                        <th>Rent</th>
                        <th></th>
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
        </div>
    );
};

export default MyListing;