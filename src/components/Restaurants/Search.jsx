import React, { useState, useContext } from "react";
import { DataContext } from "../../utils/DataContext";
import { CDN_URL } from "../../utils/constansts";

function Search() {
  const { data } = useContext(DataContext);

  const RestData =
    data?.data?.cards?.[4]?.card?.card?.gridElements?.infoWithStyle
      ?.restaurants || [];

  const [searchInput, setSearchInput] = useState("");
  const [filteredData, setFilteredData] = useState([]);

  console.log("RestData", RestData);

  const handleSearchInput = (e) => {
    const val = e.target.value.toLowerCase();
    setSearchInput(val);

    if (val.trim() === "") {
      setFilteredData([]);
      return;
    }

    const filtered = RestData.filter((item) =>
      item.info.name.toLowerCase().includes(val)
    );

    setFilteredData(filtered);
  };

  return (
    <div className="p-8">
      {/* Search bar */}
      <div className="flex justify-center items-center mb-8">
        <input
          className="w-[800px] py-2 px-4 border-2 border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
          placeholder="Search for restaurants and food"
          value={searchInput}
          onChange={handleSearchInput}
        />
        <span className="ml-4 text-2xl">
          <i className="fa-solid fa-magnifying-glass"></i>
        </span>
      </div>

      {searchInput !== "" && (
        <div className="grid grid-cols-2 gap-6 max-w-5xl mx-auto">
          {filteredData.length > 0 ? (
            filteredData.map((currItem) => (
              <div
                key={currItem.info.id}
                className="border p-4 rounded-lg shadow hover:shadow-md transition"
              >
                <div>
                  <img src={CDN_URL + currItem.info.cloudinaryImageId} />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-gray-800">
                    {currItem.info.name}
                  </h2>
                  <h3 className="text-sm text-gray-600">
                    <span className="font-extrabold">Cuisine</span>: {currItem.info.cuisines?.join(", ")}
                  </h3>
                  <h4 className="text-sm text-gray-500">
                    <span className="font-extrabold"> Rating</span>:
                    <span className=" font-extrabold text-green-700">
                      {" "}
                      {currItem.info.avgRating}
                    </span>
                  </h4>

                  <h4 className="text-sm text-gray-500"><span className="font-extrabold">Delivery:</span> {currItem.info.sla?.deliveryTime} min</h4>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center col-span-2 text-gray-500">
              No matching restaurants found.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default Search;
