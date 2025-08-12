// src/pages/Login.jsx
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../providers/AuthProvider';
import { useContext } from 'react';

import { FaGoogle } from 'react-icons/fa';
import { toast } from 'react-hot-toast';

const Login = () => {

    const { signIn, signInWithGoogle } = useContext(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        
        signIn(email, password)
            .then((result) => {
                const user = result.user;
                toast.success('Login successful!');
                navigate(location.state ? location.state : '/');
            })
            .catch((error) => {
                toast.error(error.message);
            });
    };

    const handleGoogleLogin = () => {
        signInWithGoogle()
            .then((result) => {
                const user = result.user;
                toast.success('Google login successful!');
                navigate(location.state ? location.state : '/');
            })
            .catch((error) => {
                toast.error(error.message);
            });
    };

    return (
        <form onSubmit={handleLogin} className='flex justify-center min-h-screen items-center'>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                <h2 className='font-semibold text-2xl text-center'>Login Your Account</h2>
                <div className="card-body">
                    <fieldset className="fieldset">
                        <label className="label">Email</label>
                        <input name='email' type="email" className="input" placeholder="Email" required />
                        <label className="label">Password</label>
                        <input name='password' type="password" className="input" placeholder="Password" required/>
                        <div><Link to="/auth/forgot-password" className="link link-hover">Forgot password?</Link></div>
                        <button type='submit' className="btn btn-neutral mt-4">Login</button>
                        
                        {/* Google Login Button */}
                        <div className="divider">OR</div>
                        <button 
                            type="button" 
                            onClick={handleGoogleLogin}
                            className="btn btn-outline btn-neutral w-full"
                        >
                            <FaGoogle className="mr-2" /> Continue with Google
                        </button>
                        
                        <p className='font-semibold text-center pt-5'>
                            Don't Have An Account? 
                            <Link to='/auth/register' className='text-secondary'> Register</Link>
                        </p>
                    </fieldset>
                </div>
            </div>
        </form>
    );
};

export default Login;