import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import HobbyCard from './HobbyCard';
import Lottie from 'lottie-react';
import welcomeAnimation from '../assets/welcome.json';
import loadingAnimation from '../assets/loading.json';
import categoryAnimation from '../assets/category.json';
import joinAnimation from '../assets/join.json';
import { useTheme } from '../context/ThemeContext';

const Home = () => {
    const [hobbies, setHobbies] = useState([]);
    const [loading, setLoading] = useState(true);
    const { theme, toggleTheme } = useTheme();

    useEffect(() => {
        // Fetch hobbies data
        fetch('https://hobbyhive-server.vercel.app/groups')
            .then(res => res.json())
            .then(data => {
                setHobbies(data);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching hobbies:', error);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-64 h-64">
                    <Lottie animationData={loadingAnimation} loop={true} />
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Hero Section with Theme Toggle */}
            <div className="hero bg-base-200 rounded-lg mb-8">
                <div className="hero-content flex-col lg:flex-row-reverse">
                    <div className="w-full lg:w-1/2">
                        <Lottie animationData={welcomeAnimation} loop={true} />
                    </div>
                    <div className="max-w-md">
                        <h1 className="text-5xl font-bold">Welcome to HobbyHive</h1>
                        <p className="py-6">Connect with people who share your interests and discover new hobbies!</p>
                        <div className="flex justify-center gap-4">
                            <Link to="/groups" className="btn btn-primary">Explore Groups</Link>
                            <button 
                                onClick={toggleTheme}
                                className="btn btn-outline"
                            >
                                {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Featured Groups Section */}
            <div className="mb-12">
                <h2 className="text-3xl font-bold mb-6">Featured Groups</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {hobbies.slice(0, 6).map(hobby => (
                        <HobbyCard key={hobby._id} hobby={hobby} />
                    ))}
                </div>
                {hobbies.length > 6 && (
                    <div className="text-center mt-8">
                        <Link to="/groups" className="btn btn-primary">
                            View All Groups
                        </Link>
                    </div>
                )}
            </div>

            {/* Categories Section */}
            <div className="mb-12">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-3xl font-bold">Popular Categories</h2>
                    <div className="w-24 h-24">
                        <Lottie animationData={categoryAnimation} loop={true} />
                    </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {['Sports', 'Arts', 'Technology', 'Music'].map(category => (
                        <div key={category} className="card bg-base-200 shadow-xl">
                            <div className="card-body items-center text-center">
                                <h3 className="card-title">{category}</h3>
                                <div className="card-actions">
                                    <Link to={`/groups?category=${category}`} className="btn btn-primary btn-sm">
                                        Explore
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Call to Action Section */}
            <div className="hero bg-base-200 rounded-lg">
                <div className="hero-content flex-col lg:flex-row">
                    <div className="w-full lg:w-1/2">
                        <Lottie animationData={joinAnimation} loop={true} />
                    </div>
                    <div className="max-w-md">
                        <h2 className="text-3xl font-bold mb-4">Ready to Join?</h2>
                        <p className="mb-6">Create your own group or join existing ones to connect with like-minded people.</p>
                        <Link to="/createGroup" className="btn btn-primary">Create a Group</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home; 