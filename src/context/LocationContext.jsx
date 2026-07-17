import React, { createContext, useContext, useState, useEffect } from 'react';

const LocationContext = createContext();

export const useLocation = () => useContext(LocationContext);

export const LocationProvider = ({ children }) => {
  const [userLocation, setUserLocation] = useState(null);
  const [isLocationEnabled, setIsLocationEnabled] = useState(false);
  const [locationError, setLocationError] = useState(null);
  const [searchRadius, setSearchRadius] = useState(10); // km
  const [deliveryAreas, setDeliveryAreas] = useState([
    {
      id: 1,
      name: 'Downtown',
      coordinates: { lat: 28.6139, lng: 77.2090 },
      radius: 5,
      deliveryFee: 30
    },
    {
      id: 2,
      name: 'Suburbs',
      coordinates: { lat: 28.5355, lng: 77.3910 },
      radius: 8,
      deliveryFee: 40
    },
    {
      id: 3,
      name: 'Business District',
      coordinates: { lat: 28.6448, lng: 77.2167 },
      radius: 6,
      deliveryFee: 35
    }
  ]);

  useEffect(() => {
    // Load saved location
    const savedLocation = localStorage.getItem('userLocation');
    const savedRadius = localStorage.getItem('searchRadius');
    
    if (savedLocation) {
      setUserLocation(JSON.parse(savedLocation));
      setIsLocationEnabled(true);
    }
    
    if (savedRadius) {
      setSearchRadius(parseInt(savedRadius));
    }
  }, []);

  useEffect(() => {
    // Save location to localStorage
    if (userLocation) {
      localStorage.setItem('userLocation', JSON.stringify(userLocation));
      localStorage.setItem('searchRadius', searchRadius.toString());
    }
  }, [userLocation, searchRadius]);

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser');
      return false;
    }

    setLocationError(null);
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const location = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: new Date().toISOString()
        };
        
        setUserLocation(location);
        setIsLocationEnabled(true);
        setLocationError(null);
        
        // Get address from coordinates (reverse geocoding)
        getAddressFromCoordinates(location.lat, location.lng);
      },
      (error) => {
        let errorMessage = 'Unable to get your location';
        
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location access denied. Please enable location services.';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information is unavailable.';
            break;
          case error.TIMEOUT:
            errorMessage = 'Location request timed out.';
            break;
        }
        
        setLocationError(errorMessage);
        setIsLocationEnabled(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000 // 5 minutes
      }
    );
    
    return true;
  };

  const getAddressFromCoordinates = async (lat, lng) => {
    try {
      // Using Nominatim (OpenStreetMap) for reverse geocoding
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
      );
      
      if (response.ok) {
        const data = await response.json();
        const address = {
          formatted: data.display_name || 'Unknown Location',
          city: data.address?.city || data.address?.town || data.address?.village || '',
          state: data.address?.state || '',
          country: data.address?.country || '',
          postcode: data.address?.postcode || ''
        };
        
        setUserLocation(prev => ({ ...prev, address }));
      }
    } catch (error) {
      console.error('Error getting address:', error);
    }
  };

  const searchByAddress = async (address) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&limit=1`
      );
      
      if (response.ok) {
        const data = await response.json();
        if (data && data.length > 0) {
          const location = {
            lat: parseFloat(data[0].lat),
            lng: parseFloat(data[0].lon),
            address: {
              formatted: data[0].display_name,
              city: data[0].address?.city || data[0].address?.town || '',
              state: data[0].address?.state || '',
              country: data[0].address?.country || ''
            },
            timestamp: new Date().toISOString()
          };
          
          setUserLocation(location);
          setIsLocationEnabled(true);
          setLocationError(null);
          return location;
        }
      }
    } catch (error) {
      console.error('Error searching address:', error);
      setLocationError('Error searching for address');
    }
    
    return null;
  };

  const calculateDistance = (lat1, lng1, lat2, lng2) => {
    const R = 6371; // Earth's radius in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const distance = R * c;
    return distance;
  };

  const getNearbyRestaurants = (restaurants, maxDistance = null) => {
    if (!userLocation || !isLocationEnabled) {
      return restaurants.map(restaurant => ({
        ...restaurant,
        distance: null,
        deliveryTime: restaurant.deliveryTime
      }));
    }

    const maxDist = maxDistance || searchRadius;
    
    return restaurants
      .map(restaurant => {
        const distance = calculateDistance(
          userLocation.lat,
          userLocation.lng,
          restaurant.coordinates?.lat || 28.6139,
          restaurant.coordinates?.lng || 77.2090
        );
        
        // Calculate delivery time based on distance
        let deliveryTime = restaurant.deliveryTime;
        if (distance) {
          const baseTime = parseInt(restaurant.deliveryTime) || 30;
          const additionalTime = Math.ceil(distance * 2); // 2 min per km
          deliveryTime = `${baseTime + additionalTime} min`;
        }
        
        return {
          ...restaurant,
          distance: distance ? Math.round(distance * 10) / 10 : null,
          deliveryTime
        };
      })
      .filter(restaurant => !maxDistance || restaurant.distance === null || restaurant.distance <= maxDist)
      .sort((a, b) => {
        // Sort by distance, putting restaurants without distance at the end
        if (a.distance === null && b.distance === null) return 0;
        if (a.distance === null) return 1;
        if (b.distance === null) return -1;
        return a.distance - b.distance;
      });
  };

  const getDeliveryEstimate = (restaurant) => {
    if (!userLocation || !isLocationEnabled) {
      return {
        time: restaurant.deliveryTime,
        fee: restaurant.deliveryFee,
        available: true
      };
    }

    const distance = calculateDistance(
      userLocation.lat,
      userLocation.lng,
      restaurant.coordinates?.lat || 28.6139,
      restaurant.coordinates?.lng || 77.2090
    );

    // Check if restaurant delivers to this area
    const maxDeliveryDistance = restaurant.maxDeliveryDistance || 15; // km
    
    if (distance > maxDeliveryDistance) {
      return {
        time: 'Not available',
        fee: 0,
        available: false
      };
    }

    // Calculate delivery fee based on distance
    let deliveryFee = restaurant.deliveryFee || 30;
    if (distance > 5) {
      deliveryFee += Math.ceil((distance - 5) * 5); // Extra 5₹ per km after 5km
    }

    // Calculate delivery time
    const baseTime = parseInt(restaurant.deliveryTime) || 30;
    const additionalTime = Math.ceil(distance * 2);
    const deliveryTime = `${baseTime + additionalTime} min`;

    return {
      time: deliveryTime,
      fee: deliveryFee,
      available: true,
      distance: Math.round(distance * 10) / 10
    };
  };

  const clearLocation = () => {
    setUserLocation(null);
    setIsLocationEnabled(false);
    setLocationError(null);
    localStorage.removeItem('userLocation');
    localStorage.removeItem('searchRadius');
  };

  const updateSearchRadius = (radius) => {
    setSearchRadius(radius);
  };

  const value = {
    userLocation,
    isLocationEnabled,
    locationError,
    searchRadius,
    deliveryAreas,
    getCurrentLocation,
    searchByAddress,
    getNearbyRestaurants,
    getDeliveryEstimate,
    clearLocation,
    updateSearchRadius,
    calculateDistance
  };

  return (
    <LocationContext.Provider value={value}>
      {children}
    </LocationContext.Provider>
  );
};
