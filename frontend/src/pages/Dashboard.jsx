import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-100">
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <h1 className="text-3xl font-bold text-gray-900">
                        {user?.type === 'ngo' ? 'NGO Dashboard' : 'User Dashboard'}
                    </h1>
                    <div className="flex items-center space-x-4">
                        {user?.type === 'ngo' && (
                            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                                NGO Account
                            </span>
                        )}
                        <button
                            onClick={logout}
                            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="px-4 py-6 sm:px-0">
                    <div className="border-4 border-dashed border-gray-200 rounded-lg p-6">
                        {user?.type === 'ngo' ? (
                            <>
                                <h2 className="text-2xl font-semibold mb-4">Your NGO Profile</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="bg-white p-6 rounded-lg shadow">
                                        <h3 className="text-xl font-medium mb-3">Contact Information</h3>
                                        <div className="space-y-2">
                                            <p><span className="font-medium">Organization:</span> {user.ngoName}</p>
                                            <p><span className="font-medium">Email:</span> {user.email}</p>
                                            <p><span className="font-medium">Phone:</span> {user.phoneNo}</p>
                                            <p><span className="font-medium">Location:</span> {user.city}</p>
                                        </div>
                                        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                                            <h4 className="font-medium text-blue-800 mb-2">How users will contact you:</h4>
                                            <p className="text-sm text-blue-700">
                                                Volunteers and donors will find your NGO through our platform and can contact you directly 
                                                via the phone and email listed above. Make sure this information is always up to date.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="bg-white p-6 rounded-lg shadow">
                                        <h3 className="text-xl font-medium mb-3">Quick Actions</h3>
                                        <div className="space-y-4">
                                            <button
                                                onClick={() => navigate('/')}
                                                className="w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition text-left"
                                            >
                                                View Public Listing
                                            </button>
                                            <button
                                                onClick={() => alert('Edit profile coming soon!')}
                                                className="w-full px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition text-left"
                                            >
                                                Update Profile Information
                                            </button>
                                            <button
                                                onClick={() => alert('Post needs coming soon!')}
                                                className="w-full px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition text-left"
                                            >
                                                Post Current Needs
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <>
                                <h2 className="text-2xl font-semibold mb-4">Welcome Back, {user?.email}</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="bg-white p-6 rounded-lg shadow">
                                        <h3 className="text-xl font-medium mb-3">Find NGOs</h3>
                                        <p className="mb-4">Discover NGOs in your area that need your support</p>
                                        <button
                                            onClick={() => navigate('/')}
                                            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                                        >
                                            Show NGOs Near Me
                                        </button>
                                    </div>

                                    <div className="bg-white p-6 rounded-lg shadow">
                                        <h3 className="text-xl font-medium mb-3">Your Profile</h3>
                                        <p className="mb-4">View or edit your profile information</p>
                                        <button
                                            onClick={() => alert('Profile feature coming soon!')}
                                            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
                                        >
                                            Manage Profile
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;