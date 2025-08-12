import React, { useContext } from 'react';
import { useLoaderData, useParams, Link, useNavigate } from 'react-router';
import { FaUsers, FaCalendarAlt, FaMapMarkerAlt, FaExclamationCircle } from 'react-icons/fa';
import { AuthContext } from '../providers/AuthProvider';
import Swal from 'sweetalert2';

const DetailsCard = () => {
    const { id } = useParams();
    const groups = useLoaderData();
    const group = groups.find(group => group._id === id);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const isGroupExpired = () => {
        const startDate = new Date(group.startDate);
        const currentDate = new Date();
        return startDate < currentDate;
    };

    const isAlreadyMember = () => {
        return group.members?.some(member => member.email === user?.email);
    };

    const isGroupFull = () => {
        return (group.members?.length || 0) >= group.maxMembers;
    };

    const handleJoinGroup = () => {
        if (!user) {
            Swal.fire({
                title: "Login Required",
                text: "Please login to join this group",
                icon: "info",
                showCancelButton: true,
                confirmButtonText: "Login",
                cancelButtonText: "Cancel"
            }).then((result) => {
                if (result.isConfirmed) {
                    navigate('/auth/login');
                }
            });
            return;
        }

        if (isAlreadyMember()) {
            Swal.fire({
                title: "Already a Member",
                text: "You are already a member of this group",
                icon: "info"
            });
            return;
        }

        if (isGroupFull()) {
            Swal.fire({
                title: "Group is Full",
                text: "This group has reached its maximum member limit",
                icon: "warning"
            });
            return;
        }

        const newMember = {
            name: user.displayName,
            email: user.email,
            photoURL: user.photoURL
        };

        const updatedGroup = {
            ...group,
            members: [...(group.members || []), newMember]
        };

        fetch(`https://hobbyhive-server.vercel.app/groups/${id}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updatedGroup)
        })
        .then(res => res.json())
        .then(data => {
            if (data.modifiedCount > 0) {
                Swal.fire({
                    title: "Success!",
                    text: "You have successfully joined the group",
                    icon: "success"
                });
                // Refresh the page to show updated member count
                window.location.reload();
            }
        })
        .catch(error => {
            Swal.fire({
                title: "Error!",
                text: "Failed to join the group",
                icon: "error"
            });
        });
    };

    if (!group) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-800">Group not found</h2>
                    <Link to="/groups" className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                        Browse All Groups
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-xl shadow-md overflow-hidden">
                    {/* Group Image */}
                    <div 
                        className="h-64 w-full bg-cover bg-center"
                        style={{ backgroundImage: `url(${group.imageUrl})` }}
                    ></div>

                    {/* Group Details */}
                    <div className="p-6 sm:p-8">
                        <div className="flex justify-between items-start">
                            <div>
                                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{group.groupName}</h1>
                                <span className="inline-block mt-2 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                                    {group.category}
                                </span>
                            </div>
                            <div className="text-right">
                                <p className="text-gray-600 flex items-center">
                                    <FaUsers className="mr-1" /> 
                                    {group.members?.length || 0}/{group.maxMembers} members
                                </p>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="mt-6">
                            <h2 className="text-xl font-semibold text-gray-800">About this group</h2>
                            <p className="mt-2 text-gray-600">{group.description}</p>
                        </div>

                        {/* Details Grid */}
                        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex items-start">
                                <FaCalendarAlt className="text-gray-500 mt-1 mr-3" />
                                <div>
                                    <h3 className="font-medium text-gray-900">Start Date</h3>
                                    <p className="text-gray-600">
                                        {new Date(group.startDate).toLocaleDateString('en-US', {
                                            weekday: 'long',
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        })}
                                    </p>
                                    {isGroupExpired() && (
                                        <p className="text-red-600 text-sm mt-1 flex items-center">
                                            <FaExclamationCircle className="mr-1" />
                                            This group has already started
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="flex items-start">
                                <FaMapMarkerAlt className="text-gray-500 mt-1 mr-3" />
                                <div>
                                    <h3 className="font-medium text-gray-900">Location</h3>
                                    <p className="text-gray-600">{group.location}</p>
                                    <a 
                                        href={`https://maps.google.com?q=${encodeURIComponent(group.location)}`} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="text-blue-600 hover:underline text-sm"
                                    >
                                        View on map
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Organizer Info */}
                        <div className="mt-8 pt-6 border-t border-gray-200">
                            <h3 className="font-medium text-gray-900">Organizer</h3>
                            <div className="mt-2 flex items-center">
                                <img 
                                    src={group.creatorPhoto || 'https://i.ibb.co/4dQjYzJ/user.png'} 
                                    alt={group.creatorName} 
                                    className="w-10 h-10 rounded-full mr-3"
                                />
                                <div>
                                    <p className="text-gray-900 font-medium">{group.creatorName}</p>
                                    <p className="text-gray-600 text-sm">{group.creatorEmail}</p>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-8 flex flex-col sm:flex-row gap-4">
                            {isGroupExpired() ? (
                                <div className="bg-gray-100 p-4 rounded-lg flex-1">
                                    <p className="text-gray-700 text-center">
                                        <FaExclamationCircle className="inline-block mr-2 text-red-600" />
                                        This group has already started and is no longer accepting new members.
                                    </p>
                                </div>
                            ) : isAlreadyMember() ? (
                                <div className="bg-green-100 p-4 rounded-lg flex-1">
                                    <p className="text-green-700 text-center">
                                        You are already a member of this group
                                    </p>
                                </div>
                            ) : isGroupFull() ? (
                                <div className="bg-yellow-100 p-4 rounded-lg flex-1">
                                    <p className="text-yellow-700 text-center">
                                        This group has reached its maximum member limit
                                    </p>
                                </div>
                            ) : (
                                <button 
                                    onClick={handleJoinGroup}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium flex-1 text-center"
                                >
                                    Join Group
                                </button>
                            )}
                            <Link 
                                to="/groups" 
                                className="border border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-3 rounded-lg font-medium flex-1 text-center"
                            >
                                Back to Groups
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DetailsCard;