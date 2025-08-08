import React, { useContext } from "react";
import { DataContext } from "../../utils/DataContext";
import { CDN_URL } from "../../utils/constansts";
import { Link } from "react-router-dom";

function WhatsOnYourMind() {
  const { data } = useContext(DataContext);

  const RestaurantData =
    data?.data?.cards?.[1]?.card?.card?.gridElements?.infoWithStyle
      ?.restaurants;

  console.log("RestData to check price", RestaurantData);



  return (
    <div className="overflow-x-auto whitespace-nowrap px-4 lg:mx-80 py-4 sm:mx-2">
      <h2 className="text-2xl font-extrabold p-2 m-4">What's On Your Mind</h2>

      <div className="flex space-x-4">
        {RestaurantData?.map((currItem) => (
          <Link
            key={currItem?.info?.id}
            to={`/inmind/${currItem?.info?.id}`}
            className="relative flex-shrink-0 w-full sm:w-[300px] rounded-2xl overflow-hidden shadow hover:shadow-xl transition-all duration-200 bg-white"
          >
            <div>
              {currItem?.info?.aggregatedDiscountInfoV3?.subHeader && (
                <div className="absolute top-2 left-2 bg-black bg-opacity-60 text-white text-xs font-semibold px-2 py-1 rounded-md z-10">
                  {currItem.info.aggregatedDiscountInfoV3.subHeader}
                </div>
              )}

              <img
                src={CDN_URL + currItem?.info?.cloudinaryImageId}
                alt={currItem?.info?.name || "Restaurant"}
                className="w-full h-44 object-cover"
              />

              <div className="p-4">
                <h2 className="text-base font-bold truncate mb-1">
                  {currItem?.info?.name}
                </h2>

                <p className="text-sm font-medium text-gray-700 flex items-center gap-1 mb-1">
                  <span>{currItem?.info?.avgRating}</span>
                  <i className="fa-solid fa-star text-green-600 text-xs"></i>
                  <span className="text-gray-400">•</span>
                  <span>{currItem?.info?.sla?.slaString}</span>
                </p>

                <p className="text-sm text-gray-500 truncate">
                  {currItem?.info?.cuisines?.join(", ")}
                </p>

                <p className="text-sm text-gray-400">
                  {currItem?.info?.locality}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default WhatsOnYourMind;
