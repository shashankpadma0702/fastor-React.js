import { fetchRestaurants, fetchRestaurantById } from "./mockData";

export const restaurantService = {
  getRestaurants: fetchRestaurants,
  getRestaurantById: fetchRestaurantById,
};

export default restaurantService;
