import React from 'react';

const LoadingSpinner = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center">
            <span className="loading loading-spinner loading-lg text-primary"></span>
            <span className="loading loading-bars loading-xl"></span>
        </div>
    );
};

export default LoadingSpinner; 