import React, { useContext } from "react";
import { CDN_URL } from "../../utils/constansts";
import { DataContext } from "../../utils/DataContext";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addItem } from "../../utils/cartSlice";

function InMindDetails() {
  const { data } = useContext(DataContext);
  const { id } = useParams();
  const dispatch = useDispatch();

  console.log("Navigated ID:", id);

  const RestaurantData =
    data?.data?.cards?.[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];

  const restaurant = RestaurantData.find((currItem) => currItem.info.id === id);

  if (!restaurant) {
    return (
      <div className="text-center text-red-600 font-semibold mt-10">
        ❌ Restaurant not found.
      </div>
    );
  }

  // Parse costForTwo string or number
function parseCostForTwo(val) {
  if (val == null) return 0;
  if (typeof val === "number") return val;
  const num = parseFloat(val.replace(/[^0-9.]/g, ""));
  return isNaN(num) ? 0 : num/2;
}


  const info = restaurant.info;

  const handleAddItem = () => {
    // Shape data the way Cart expects it
    const itemForCart = {
      card: {
        info: {
          name: info.name,
          price: parseCostForTwo(info.costForTwo), // Or real menu price if available
          category: info.cuisines?.join(", "),
          description: `Located at ${info.areaName}, rated ${info.avgRating}⭐`,
          imageId: info.cloudinaryImageId,
        },
      },
    };
    dispatch(addItem(itemForCart));
  };

  return (
    <div className="flex justify-center items-center mt-10">
      <div className="flex flex-col items-center bg-white rounded-xl shadow-lg p-6 w-[650px]">
        <img
          className="h-64 w-full object-cover rounded-lg"
          src={CDN_URL + info.cloudinaryImageId}
          alt={info.name}
        />

        <h2 className="font-extrabold text-3xl mt-4">{info.name}</h2>
        <h3 className="font-semibold text-gray-700 flex items-center gap-2">
          {info.avgRating}
          <span className="text-green-700">
            <i className="fa-solid fa-star"></i>
          </span>
          • {info.sla?.deliveryTime} mins
        </h3>

        <p className="text-gray-700 font-medium">{info.costForTwo}</p>
        <p className="text-gray-500">{info.areaName}</p>

        <p className="mt-2 text-gray-600">
          <span className="font-semibold">Cuisines:</span> {info.cuisines?.join(", ")}
        </p>

        <p className="mt-1 text-gray-600">
          <span className="font-semibold">Availability:</span>{" "}
          {info.availability?.opened ? "Open" : "Closed"}{" "}
          {info.availability?.nextCloseTime && (
            <span>• Closes at {info.availability.nextCloseTime}</span>
          )}
        </p>

        {info.aggregatedDiscountInfoV3 && (
          <p className="mt-2 text-red-500 font-bold">
            {info.aggregatedDiscountInfoV3.header}{" "}
            {info.aggregatedDiscountInfoV3.subHeader}
          </p>
        )}

        <button
          onClick={handleAddItem}
          className="bg-green-800 text-white px-8 m-3 py-2 rounded-lg hover:bg-green-700"
        >
          ADD
        </button>
      </div>
    </div>
  );
}

export default InMindDetails;
