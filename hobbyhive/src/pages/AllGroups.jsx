import React from 'react';
import { useLoaderData } from 'react-router';
import HobbyCard from './HobbyCard';

const AllGroups = () => {
    const hobbies = useLoaderData();

    return (
        <div className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">All Groups</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {hobbies.map(hobby => (
                    <HobbyCard key={hobby._id} hobby={hobby} />
                ))}
            </div>
        </div>
    );
};

export default AllGroups; 