import React from 'react';
import { Link } from 'react-router';

const RoommateData = ({ roommate, index }) => {
    const {_id,title, description, location, rent} = roommate;
    return (
        <tr>
            <td>{ index +1 }</td>
            <td>
                <div className="flex items-center gap-3">
                    <div className="font-bold">{title}</div>
                </div>
            </td>
            <td>
                <div className="text-sm opacity-50">{description}</div>
            </td>
            <td>{location}</td>
            <td>{rent}</td>
            <th>
                <Link to={`/roommateDetails/${_id}`}>
                    <button className="btn text-white btn-ghost bg-violet-600 btn-xs">See More</button>
                </Link>
            </th>
        </tr>
    );
};

export default RoommateData;