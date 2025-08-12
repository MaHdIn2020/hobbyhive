import React from 'react';
import { Link, } from 'react-router';

const HobbyCard = ({hobby}) => {
    return (
        <div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
        <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${hobby.imageUrl})` }}></div>
        <div className="p-6">
          <div className="flex justify-between items-start mb-2 w-[50] h-[50]">
            <h3 className="text-xl font-bold ">{hobby.groupName}</h3>
            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">{hobby.category}</span>
          </div>
          <p className="text-gray-600 mb-4">{hobby.description}</p>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">Starts: {hobby.startDate}</span>
            <Link to={`/group/${hobby._id}`} className="text-blue-600 hover:text-blue-800 font-medium">
              See Details →
            </Link>
            
          </div>
        </div>
      </div>
        </div>
    );
};

export default HobbyCard;