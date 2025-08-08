import React, { useState, useEffect } from "react";
import { MENU_DATA } from "../../utils/constansts";
import RestaurantCategory from "./RestaurantCategory";

function RestMenu() {
  const [menuData, setMenuData] = useState(null);
  const [loading, setLoading] = useState(true);

  async function fetchData() {
    try {
      const res = await fetch(MENU_DATA);
      const json = await res.json();
      setMenuData(json);
    } catch (error) {
      console.error("Failed to fetch menu:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  const RestMenuData =
    menuData?.data?.cards?.[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.[5]
      ?.card?.card?.itemCards || [];

  if (loading) {
    return (
      <p className="text-center text-gray-500 py-6">Loading menu...</p>
    );
  }

  if (!RestMenuData.length) {
    return (
      <p className="text-center text-gray-500 py-6">
        No menu items available.
      </p>
    );
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8  mx-auto py-6">
      
      <RestaurantCategory menuData={menuData} />
    </div>
  );
}

export default RestMenu;
