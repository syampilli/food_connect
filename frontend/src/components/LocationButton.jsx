import React from 'react';
import axios from 'axios';

const LocationButton = ({ onLocationFound }) => {
    const [error, setError] = React.useState('');

    const getCityFromCoordinates = async (latitude, longitude) => {
        const apiKey = 'a38d8b7020df4ded9da067589c7743a2'; // Ensure you have this in your .env file
        const url = `https://api.opencagedata.com/geocode/v1/json?q=${latitude}+${longitude}&key=${apiKey}`;

        try {
            const response = await axios.get(url);
            if (response.data.results.length > 0) {
                const components = response.data.results[0].components;
                return components.city || components.town || components.village || 'unknownLocation';
            }
            
            return null;
        } catch (error) {
            console.error('Error fetching city:', error);
            return null;
        }
    };

    const handleGetLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(async (position) => {
                const { latitude, longitude } = position.coords;
                const cityName = await getCityFromCoordinates(latitude, longitude);
                if (cityName) {
                    onLocationFound(cityName.toLowerCase());
                    console.log(cityName);
                } else {
                    setError('Unable to fetch city name.');
                }
            }, (error) => {
                console.error('Error getting location:', error);
                setError('Unable to retrieve your location.');
            });
        } else {
            setError('Geolocation is not supported by this browser.');
        }
    };

    return (
        <>
            <button 
                onClick={handleGetLocation}
                className="w-52 h-52 rounded-full bg-blue-500 text-white text-xl font-bold flex items-center justify-center shadow-lg transition duration-300 ease-in-out transform hover:scale-110 m-3"
            >
                Show NGOs
            </button>
            {error && <p className="text-red-500 text-center">{error}</p>}
        </>
    );
};

export default LocationButton;