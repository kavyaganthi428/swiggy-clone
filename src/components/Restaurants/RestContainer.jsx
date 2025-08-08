import React, { useContext, useState } from "react";
import { DataContext } from "../../utils/DataContext";
import { Link } from "react-router-dom";
import RestCard from "./RestCard";
import WhatsOnYourMind from "./WhatsOnYourMind";

function RestContainer() {
  const { data } = useContext(DataContext);
  const [filteredRestaurants, setFilteredRestaurants] = useState(null);
  const [searchInput, setSearchInput] = useState("");

  const RestaurantData =
    data?.data?.cards?.[4]?.card?.card?.gridElements?.infoWithStyle
      ?.restaurants || [];

  //  Top rated restaurants
  const handleTopRest = () => {
    const filteredData = RestaurantData.filter(
      (item) => Number(item.info.avgRating) >= 4.5
    );
    setFilteredRestaurants(filteredData);
  };

  // Filter: Search restaurants
  const handleInput = (e) => {
    const value = e.target.value;
    setSearchInput(value);

    if (value.trim() === "") {
      setFilteredRestaurants(null);
      return;
    }

    const filteredData = RestaurantData.filter((item) =>
      item.info.name.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredRestaurants(filteredData);
  };

  const restaurantsToRender = filteredRestaurants ?? RestaurantData;

  return (
    <div className="max-w-7xl mx-auto px-4">
      <div className="sticky top-0 z-10 bg-white py-4 shadow-sm flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
        <div className="flex gap-3">
          <button
            className="bg-amber-400 hover:bg-amber-500 transition px-4 py-2 rounded-lg font-medium"
            onClick={handleTopRest}
          >
            ⭐ Top Rated
          </button>
        </div>

        <input
          className="border border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-300 outline-none px-4 py-2 rounded-lg w-full sm:w-64"
          value={searchInput}
          onChange={handleInput}
          type="text"
          placeholder="Search Restaurants..."
        />
      </div>

      <div className="mt-6">
        <WhatsOnYourMind />
      </div>

      <h2 className="text-2xl font-extrabold">Restaurants with online food delivery in Bangalore</h2>

      <div className="grid gap-6 mt-8 sm:grid-cols-2 lg:grid-cols-3   xl:grid-cols-4">
        

        {restaurantsToRender.length > 0 ? (
          restaurantsToRender.map((item) => (
            <Link
              to={`/restaurant/${item.info.id}`}
              key={item.info.id}
              className="no-underline text-black"
            >
              <RestCard data={item} />
            </Link>
          ))
        ) : (
          <p className="text-center text-gray-600 col-span-full py-8 bg-gray-50 rounded-lg">
            🍽 No restaurants found. Try searching something else!
          </p>
        )}
      </div>
    </div>
  );
}

export default RestContainer;
