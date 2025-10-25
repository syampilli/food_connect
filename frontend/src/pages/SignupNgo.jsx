import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ngoSignup } from '../services/api';
import { useAuth } from '../context/AuthContext';

const SignupNgo = () => {
    const [formData, setFormData] = useState({
        ngoName: '',
        email: '',
        password: '',
        phoneNo: '',
        city: ''
    });
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await ngoSignup(formData);
            login(response.data.token, { email: formData.email, type: 'ngo' });
            navigate('/dashboard');
        } catch (error) {
            setError(error.response?.data?.message || 'Registration failed. Please try again.');
            console.error('Signup error:', error);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow-md">
                <h2 className="text-3xl font-extrabold text-center text-gray-900">NGO Registration</h2>
                {error && <p className="text-red-500 text-center">{error}</p>}
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="ngoName" className="block text-sm font-medium text-gray-700">
                            NGO Name
                        </label>
                        <input
                            id="ngoName"
                            name="ngoName"
                            type="text"
                            required
                            className="mt-1 p-2 w-full border border-gray-300 rounded-md"
                            value={formData.ngoName}
                            onChange={handleChange}
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                            Email
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            className="mt-1 p-2 w-full border border-gray-300 rounded-md"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                            Password
                        </label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            required
                            className="mt-1 p-2 w-full border border-gray-300 rounded-md"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>
                    <div>
                        <label htmlFor="phoneNo" className="block text-sm font-medium text-gray-700">
                            Phone Number
                        </label>
                        <input
                            id="phoneNo"
                            name="phoneNo"
                            type="tel"
                            pattern="[0-9]{10}"
                            required
                            className="mt-1 p-2 w-full border border-gray-300 rounded-md"
                            value={formData.phoneNo}
                            onChange={handleChange}
                            placeholder="10 digit phone number"
                        />
                    </div>
                    <div>
                        <label htmlFor="city" className="block text-sm font-medium text-gray-700">
                            City
                        </label>
                        <input
                            id="city"
                            name="city"
                            type="text"
                            required
                            className="mt-1 p-2 w-full border border-gray-300 rounded-md"
                            value={formData.city}
                            onChange={handleChange}
                        />
                    </div>
                    <div>
                        <button
                            type="submit"
                            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700"
                        >
                            Register as NGO
                        </button>
                    </div>
                </form>
                <div className="text-center">
                    <p className="text-sm text-gray-600">
                        Already have an account?{' '}
                        <Link to="/loginngo" className="font-medium text-green-600 hover:text-green-500">
                            NGO Login
                        </Link>
                    </p>
                    <p className="text-sm text-gray-600 mt-2">
                        Are you a regular user?{' '}
                        <Link to="/signup" className="font-medium text-blue-600 hover:text-blue-500">
                            User Signup
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SignupNgo;