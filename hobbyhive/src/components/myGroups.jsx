import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../providers/AuthProvider';
import { Link } from 'react-router';
import Swal from 'sweetalert2';
import LoadingSpinner from './LoadingSpinner';

const MyGroups = () => {
    const { user } = useContext(AuthContext);
    const [myGroups, setMyGroups] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch all groups
        fetch('https://hobbyhive-server.vercel.app/groups')
            .then(res => res.json())
            .then(data => {
                // Filter groups where user is the creator
                const filteredGroups = data.filter(group => 
                    group.creatorEmail === user?.email
                );
                setMyGroups(filteredGroups);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching groups:', error);
                setLoading(false);
            });
    }, [user]);

    const handleDelete = (id) => {
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, delete it!'
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`https://hobbyhive-server.vercel.app/groups/${id}`, {
                    method: 'DELETE'
                })
                .then(res => res.json())
                .then(data => {
                    if (data.deletedCount > 0) {
                        Swal.fire(
                            'Deleted!',
                            'Your group has been deleted.',
                            'success'
                        );
                        // Remove the deleted group from state
                        setMyGroups(myGroups.filter(group => group._id !== id));
                    }
                });
            }
        });
    };

    if (loading) {
        return <LoadingSpinner />;
    }

    return (
        <div className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold">My Created Groups</h2>
                <p className="mt-2 text-gray-600">Manage your created hobby groups</p>
            </div>

            {myGroups.length === 0 ? (
                <div className="text-center py-12">
                    <h3 className="text-xl font-semibold text-gray-700 mb-4">No Groups Created Yet</h3>
                    <p className="text-gray-600 mb-6">You haven't created any groups yet.</p>
                    <Link 
                        to="/createGroup" 
                        className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium"
                    >
                        Create Your First Group
                    </Link>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="table w-full">
                        {/* Table header */}
                        <thead>
                            <tr>
                                <th>Group Name</th>
                                <th>Category</th>
                                <th>Members</th>
                                <th>Location</th>
                                <th>Start Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {myGroups.map(group => (
                                <tr key={group._id}>
                                    <td>
                                        <div className="flex items-center space-x-3">
                                            <div className="avatar">
                                                <div className="mask mask-squircle w-12 h-12">
                                                    <img src={group.imageUrl} alt={group.groupName} />
                                                </div>
                                            </div>
                                            <div>
                                                <div className="font-bold">{group.groupName}</div>
                                                <div className="text-sm opacity-50">{group.creatorName}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>{group.category}</td>
                                    <td>{group.members?.length || 0}/{group.maxMembers}</td>
                                    <td>{group.location}</td>
                                    <td>{new Date(group.startDate).toLocaleDateString()}</td>
                                    <td>
                                        <div className="flex gap-2">
                                            <Link 
                                                to={`/updateGroup/${group._id}`}
                                                className="btn btn-sm btn-info"
                                            >
                                                Update
                                            </Link>
                                            <button 
                                                onClick={() => handleDelete(group._id)}
                                                className="btn btn-sm btn-error"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default MyGroups;