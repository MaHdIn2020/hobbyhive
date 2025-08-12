import React from 'react';
import { Link } from 'react-router';

const ErrorPage = ({ errorCode = 404, errorMessage = "Page Not Found" }) => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 text-center">
                <div>
                    <h1 className="text-9xl font-extrabold text-primary">{errorCode}</h1>
                    <h2 className="mt-6 text-3xl font-bold text-gray-900">{errorMessage}</h2>
                    <p className="mt-2 text-sm text-gray-600">
                        {errorCode === 404 
                            ? "The page you're looking for doesn't exist or has been moved."
                            : "Something went wrong. Please try again later."}
                    </p>
                </div>
                <div className="mt-8 space-y-4">
                    <Link
                        to="/"
                        className="btn btn-primary btn-block"
                    >
                        Go back home
                    </Link>
                    <button
                        onClick={() => window.history.back()}
                        className="btn btn-outline btn-block"
                    >
                        Go back
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ErrorPage; 