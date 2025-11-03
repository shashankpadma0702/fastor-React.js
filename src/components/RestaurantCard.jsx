import React from 'react';

const RestaurantCard = ({ restaurant, onClick }) => {
  return (
    <div 
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer transform hover:-translate-y-1 transition-transform duration-200"
      onClick={onClick}
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={restaurant.imageURL} 
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 bg-white rounded-full px-2 py-1 flex items-center shadow-sm">
          <span className="text-yellow-500 text-sm font-semibold">★</span>
          <span className="text-gray-700 text-sm font-medium ml-1">
            {restaurant.rating}
          </span>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-lg text-gray-800 mb-1 truncate">
          {restaurant.name}
        </h3>
        <p className="text-gray-600 text-sm mb-2 truncate">
          {restaurant.cuisine}
        </p>
        <div className="flex justify-between items-center text-sm text-gray-500">
          <span>{restaurant.deliveryTime}</span>
          <span>{restaurant.address.split(',')[0]}</span>
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;