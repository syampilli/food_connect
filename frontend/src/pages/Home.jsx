import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import NGOList from '../components/NGOList';
import LocationButton from '../components/LocationButton';
import { getNgosByCity } from '../services/api';

const Home = () => {
    const [ngos, setNgos] = useState([]);
    const [error, setError] = useState('');
    const [showNgos, setShowNgos] = useState(false);
    const navigate = useNavigate();

    const handleGetLocation = async (city) => {
        try {
            const response = await getNgosByCity(city);
            setNgos(response.data);
            setShowNgos(true);
        } catch (error) {
            console.error('Error fetching NGOs:', error);
            setError('Error fetching NGOs.');
        }
    };

    return (
        <div className='flex flex-col justify-center h-screen bg-gray-200'>
            <div className='flex justify-center'>
                <div className='p-20'>
                    <LocationButton onLocationFound={handleGetLocation} />
                    
                    {showNgos && (
                        <div className="text-center">
                            <NGOList ngos={ngos} />
                            <button 
                                onClick={() => setShowNgos(false)}
                                className="mt-4 px-4 py-2 rounded bg-blue-500 text-white font-semibold shadow-md transition duration-300 ease-in-out transform hover:scale-105"
                            >
                                Back
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Home;