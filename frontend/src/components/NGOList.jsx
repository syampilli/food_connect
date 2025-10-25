import React from 'react';

const NGOList = ({ ngos }) => {
    if (ngos.length === 0) {
        return <p className="text-red-500">No NGOs found</p>;
    }

    return (
        <div className="space-y-4">
            {ngos.map(ngo => (
                <div key={ngo._id} className="p-4 bg-white rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold">{ngo.ngoName}</h3>
                    <p className="text-gray-600">Email: {ngo.email}</p>
                    <p className="text-gray-600">Phone: {ngo.phoneNo}</p>
                    <p className="text-gray-600">Location: {ngo.city}</p>
                </div>
            ))}
        </div>
    );
};

export default NGOList;