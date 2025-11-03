export const mockRestaurants = [
  {
    id: "1",
    name: "Urban Bistro",
    rating: 4.5,
    address: "123 Main Street, Downtown, City Center",
    imageURL:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop",
    cuisine: "Contemporary",
    deliveryTime: "25-35 min",
    priceRange: "$$",
    description: "Modern dining with a creative twist on classic dishes",
  },
  {
    id: "2",
    name: "Spice Garden",
    rating: 4.2,
    address: "456 Oak Avenue, Midtown, City Center",
    imageURL:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&h=600&fit=crop",
    cuisine: "Indian",
    deliveryTime: "30-40 min",
    priceRange: "$$",
    description: "Authentic Indian flavors with traditional recipes",
  },
  {
    id: "3",
    name: "Ocean Blue",
    rating: 4.7,
    address: "789 Beach Road, Seaside, Coastal Area",
    imageURL:
      "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=800&h=600&fit=crop",
    cuisine: "Seafood",
    deliveryTime: "20-30 min",
    priceRange: "$$$",
    description: "Fresh seafood with ocean views and premium quality",
  },
  {
    id: "4",
    name: "Mamma Mia Pizzeria",
    rating: 4.3,
    address: "321 Pizza Lane, Little Italy, Downtown",
    imageURL:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800&h=600&fit=crop",
    cuisine: "Italian",
    deliveryTime: "15-25 min",
    priceRange: "$",
    description:
      "Traditional Italian pizzas made with love and fresh ingredients",
  },
  {
    id: "5",
    name: "Burger Junction",
    rating: 4.0,
    address: "654 Burger Street, Food Court, Mall Road",
    imageURL:
      "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&h=600&fit=crop",
    cuisine: "American",
    deliveryTime: "10-20 min",
    priceRange: "$",
    description: "Gourmet burgers and fries for quick delicious meals",
  },
  {
    id: "6",
    name: "Green Leaf Cafe",
    rating: 4.6,
    address: "987 Garden Road, Parkview, Residential Area",
    imageURL:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&h=600&fit=crop",
    cuisine: "Vegetarian",
    deliveryTime: "15-25 min",
    priceRange: "$$",
    description: "Healthy vegetarian and vegan options in a cozy atmosphere",
  },
];

export const fetchRestaurants = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ data: mockRestaurants });
    }, 1000);
  });
};

export const fetchRestaurantById = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const restaurant = mockRestaurants.find((r) => r.id === id);
      if (restaurant) {
        resolve({ data: restaurant });
      } else {
        reject(new Error("Restaurant not found"));
      }
    }, 500);
  });
};
