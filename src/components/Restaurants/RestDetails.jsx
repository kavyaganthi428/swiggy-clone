import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { DataContext } from "../../utils/DataContext";
import { CDN_URL } from "../../utils/constansts";
import RestMenu from "./RestMenu";

function RestDetails() {
  const { id } = useParams();
  const { data } = useContext(DataContext);

  const restaurants =
    data?.data?.cards?.[4]?.card?.card?.gridElements?.infoWithStyle
      ?.restaurants;

  const restaurant = restaurants?.find((item) => item.info.id === id);

  if (!restaurant) {
    return <h2 className="p-6 text-xl">Restaurant not found</h2>;
  }

  const info = restaurant.info;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
     
      <img
        src={CDN_URL + info.cloudinaryImageId}
        alt={info.name}
        className="w-full h-56 sm:h-64 md:h-72 object-cover rounded-lg"
      />

 
      <h2 className="text-2xl sm:text-3xl font-bold mt-4">{info.name}</h2>
      <p className="text-gray-600 mt-2 text-sm sm:text-base">
        {info.cuisines.join(", ")}
      </p>

      <p className="text-gray-700 mt-1 text-sm sm:text-base">
        {info.avgRating} ⭐
      </p>

      <p className="mt-4 text-sm text-gray-500">
        <b>Cost For Two: </b> {info.costForTwo}
      </p>

      <p className="mt-2 text-sm text-gray-500">
        <b>Area:</b> {info.areaName} | <b>City:</b> {info.city}
      </p>

      <p className="mt-2 text-sm text-gray-500">
        <b>Locality:</b> {info.locality}
      </p>

      <p className="mt-2 text-sm text-gray-500">
        <b>Cuisines:</b> {info.cuisines.join(", ")}
      </p>

      <p className="mt-2 text-sm text-gray-500">
        <b>Delivery Time:</b> {info.sla.deliveryTime} min
      </p>

      
      <div className="mt-6">
        <RestMenu />
      </div>
    </div>
  );
}

export default RestDetails;
