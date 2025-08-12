import React, { useContext, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { AuthContext } from '../providers/AuthProvider';
import Swal from 'sweetalert2';
import LoadingSpinner from './LoadingSpinner';

const UpdateGroup = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [loading, setLoading] = useState(true);
    const [group, setGroup] = useState(null);

    useEffect(() => {
        // Fetch the specific group
        fetch(`https://hobbyhive-server.vercel.app/groups/${id}`)
            .then(res => res.json())
            .then(data => {
                setGroup(data);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching group:', error);
                setLoading(false);
            });
    }, [id]);

    const handleUpdate = e => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const updatedGroup = Object.fromEntries(formData.entries());

        // Add creator info
        updatedGroup.creatorName = user.displayName;
        updatedGroup.creatorEmail = user.email;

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
                    title: "Group Updated Successfully!",
                    icon: "success",
                    draggable: true
                });
                navigate('/myGroups');
            }
        })
        .catch(error => {
            Swal.fire({
                title: "Error!",
                text: "Failed to update group",
                icon: "error",
                draggable: true
            });
        });
    };

    if (loading) {
        return <LoadingSpinner />;
    }

    if (!group) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-800">Group not found</h2>
                    <p className="mt-2 text-gray-600">The group you're looking for doesn't exist.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="bg-white shadow rounded-lg p-6 sm:p-8">
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-gray-900">Update Group</h2>
                        <p className="mt-1 text-gray-600">Modify your hobby group details</p>
                    </div>

                    <form onSubmit={handleUpdate} className="space-y-6">
                        {/* Group Name */}
                        <div>
                            <label htmlFor="groupName" className="block text-sm font-medium text-gray-700">
                                Group Name *
                            </label>
                            <input
                                type="text"
                                id="groupName"
                                name="groupName"
                                defaultValue={group.groupName}
                                className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                                required
                            />
                        </div>

                        {/* Category Dropdown */}
                        <div>
                            <label htmlFor="category" className="block text-sm font-medium text-gray-700">
                                Hobby Category *
                            </label>
                            <select
                                id="category"
                                name="category"
                                defaultValue={group.category}
                                className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                                required
                            >
                                <option value="">Select a category</option>
                                <option value="Drawing & Painting">Drawing & Painting</option>
                                <option value="Photography">Photography</option>
                                <option value="Video Gaming">Video Gaming</option>
                                <option value="Fishing">Fishing</option>
                                <option value="Running">Running</option>
                                <option value="Cooking">Cooking</option>
                                <option value="Reading">Reading</option>
                                <option value="Writing">Writing</option>
                            </select>
                        </div>

                        {/* Description */}
                        <div>
                            <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                                Description *
                            </label>
                            <textarea
                                id="description"
                                name="description"
                                defaultValue={group.description}
                                rows={4}
                                className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                                required
                            ></textarea>
                        </div>

                        {/* Location */}
                        <div>
                            <label htmlFor="location" className="block text-sm font-medium text-gray-700">
                                Meeting Location *
                            </label>
                            <input
                                type="text"
                                id="location"
                                name="location"
                                defaultValue={group.location}
                                className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                                required
                            />
                        </div>

                        {/* Max Members */}
                        <div>
                            <label htmlFor="maxMembers" className="block text-sm font-medium text-gray-700">
                                Maximum Members *
                            </label>
                            <input
                                type="number"
                                id="maxMembers"
                                name="maxMembers"
                                defaultValue={group.maxMembers}
                                min="2"
                                className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                                required
                            />
                        </div>

                        {/* Start Date */}
                        <div>
                            <label htmlFor="startDate" className="block text-sm font-medium text-gray-700">
                                Start Date *
                            </label>
                            <input
                                type="date"
                                id="startDate"
                                name="startDate"
                                defaultValue={group.startDate}
                                className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                                required
                            />
                        </div>

                        {/* Image URL */}
                        <div>
                            <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700">
                                Group Image URL *
                            </label>
                            <input
                                type="url"
                                id="imageUrl"
                                name="imageUrl"
                                defaultValue={group.imageUrl}
                                className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                                required
                            />
                        </div>
                        {/* Creator Info (readonly) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="creatorName" className="block text-sm font-medium text-gray-700">
              Your Name
            </label>
            <input
              type="text"
              id="creatorName"
              name="creatorName"
              value={user.displayName}
              readOnly
              className="mt-1 block w-full rounded-md border border-gray-300 bg-gray-100 shadow-sm sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="creatorEmail" className="block text-sm font-medium text-gray-700">
              Your Email
            </label>
            <input
              type="email"
              id="creatorEmail"
              name="creatorEmail"
              value={user.email}
              readOnly
              className="mt-1 block w-full rounded-md border border-gray-300 bg-gray-100 shadow-sm sm:text-sm"
            />
          </div>
        </div>

                        {/* Submit Button */}
                        <div className="pt-4">
                            <button
                                type="submit"
                                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                            >
                                Update Group
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default UpdateGroup;
