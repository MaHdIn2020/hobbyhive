import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../providers/AuthProvider';
import { useContext } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

import { toast } from 'react-hot-toast';

const Register = () => {

    
    const { createUser, updateUserProfile } = useContext(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();
    
    const [showPassword, setShowPassword] = useState(false);
    const [nameError, setNameError] = useState("");
    const [passwordError, setPasswordError] = useState("");
    
    const handleRegister = (e) => {
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        if(name.length < 5){
            setNameError("Name should be more than 5 characters");
            toast.error("Name should be more than 5 characters");
            return;
        }
        else{
            setNameError("");
        }

        const photo = form.photo.value;
        const email = form.email.value;
        const password = form.password.value;

        // Password validation
        if(!/[A-Z]/.test(password)){
            setPasswordError("Password must contain an uppercase letter");
            toast.error("Password must contain an uppercase letter");
            return;
        }
        if(!/[a-z]/.test(password)){
            setPasswordError("Password must contain a lowercase letter");
            toast.error("Password must contain a lowercase letter");
            return;
        }
        if(password.length < 6){
            setPasswordError("Password must be at least 6 characters");
            toast.error("Password must be at least 6 characters");
            return;
        }
        setPasswordError("");
        
        createUser(email, password)
                .then((result) => {
                    // Wait for profile update to complete before navigating
                    return updateUserProfile(name, photo)
                        .then(() => {
                            toast.success('Registration successful!');
                            navigate(location.state?.from || '/auth/login');
                        });
                })
                .catch((error) => {
                    toast.error(error.message);
                });
    };

    // Toggle password visibility
    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div className='flex justify-center min-h-screen items-center'>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                <h2 className='font-semibold text-2xl text-center'>Register Your Account</h2>
                <form onSubmit={handleRegister} className="card-body">
                    <fieldset className="fieldset">
                        <label className='label'>Name</label>
                        <input 
                            name='name' 
                            type="text" 
                            className='input' 
                            placeholder='Name' 
                            required
                        />
                        {
                            nameError && <p className='text-xs text-red-500'>{nameError}</p>
                        }
                        <label className='label'>PhotoURL</label>
                        <input 
                            name='photo' 
                            type="text" 
                            className='input' 
                            placeholder='URL' 
                            required
                        />
                        
                        <label className="label">Email</label>
                        <input 
                            name='email' 
                            type="email" 
                            className="input" 
                            placeholder="Email" 
                            required
                        />
                        
                        <label className="label">Password</label>
                        <div className="relative">
                            <input 
                                name='password' 
                                type={showPassword ? "text" : "password"} 
                                className="input w-full pr-10" 
                                placeholder="Password" 
                                required
                            />
                            <button
                                type="button"
                                onClick={togglePasswordVisibility}
                                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-600 hover:text-gray-800"
                            >
                                {showPassword ? (
                                    <FaEyeSlash className="h-5 w-5" />
                                ) : (
                                    <FaEye className="h-5 w-5" />
                                )}
                            </button>
                        </div>
                        {
                            passwordError && <p className='text-xs text-red-500'>{passwordError}</p>
                        }

                        <div>
                            <Link to="/auth/forgot-password" className="link link-hover">
                                Forgot password?
                            </Link>
                        </div>

                        <button 
                            type='submit' 
                            className="btn btn-neutral mt-4"
                        >
                            Register
                        </button>

                        <p className='font-semibold text-center pt-5'>
                            Already Have An Account? 
                            <Link to='/auth/login' className='text-secondary'> Login</Link>
                        </p>
                    </fieldset>
                </form>
            </div>
        </div>
    );
};

export default Register;