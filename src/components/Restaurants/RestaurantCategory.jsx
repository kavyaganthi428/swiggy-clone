// import { useState } from "react";
// import { CDN_URL } from "../../utils/constansts";
// import { useDispatch, useSelector } from "react-redux";
// import { addItem, removeItem } from "../../utils/cartSlice";

// function RestaurantCategory({ menuData }) {
//   const [showIndex, setShowIndex] = useState(null);
//   const dispatch = useDispatch();
//   const cartItems = useSelector((state) => state.cart.items);

//   const Allcards =
//     menuData?.data?.cards?.[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards;

//   const categories = Allcards?.filter(
//     (c) =>
//       c.card.card?.["@type"] ===
//       "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
//   );

//   const toggleCategory = (index) => {
//     setShowIndex(showIndex === index ? null : index);
//   };

//   const getItemQuantity = (itemId) => {
//     const found = cartItems.find((i) => i.card.info.id === itemId);
//     return found ? found.quantity : 0;
//   };

//   const handleAddItem = (item) => {
//     dispatch(addItem(item));
//   };

//   const handleRemoveItem = (itemId) => {
//     dispatch(removeItem(itemId));
//   };

//   return (
//     <div className="w-[800px] flex flex-col mx-auto px-4 py-6">
//       {categories?.map((item, index) => (
//         <div
//           key={item.card.card.title}
//           className="mb-10 border-b-8 border-gray-200 pb-4"
//         >
//           {/* Category header */}
//           <div
//             className="flex justify-between items-center cursor-pointer"
//             onClick={() => toggleCategory(index)}
//           >
//             <h1 className="text-lg font-bold text-gray-800">
//               {item.card.card.title} ({item.card.card.itemCards.length})
//             </h1>
//             <span
//               className={`text-xl font-extrabold transition-transform ${
//                 showIndex === index ? "rotate-180" : ""
//               }`}
//             >
//               ^
//             </span>
//           </div>

//           {/* Items */}
//           {showIndex === index && (
//             <div className="space-y-6 mt-4">
//               {item.card.card.itemCards.map((currItem) => {
//                 const qty = getItemQuantity(currItem.card.info.id);
//                 return (
//                   <div
//                     key={currItem.card.info.id}
//                     className="flex justify-between items-start bg-white border border-gray-200 rounded-xl shadow-sm p-4 hover:shadow-md transition"
//                   >
//                     {/* Left: Text */}
//                     <div className="flex-1 pr-4">
//                       <h2 className="text-base font-bold text-gray-900">
//                         {currItem.card.info.name}
//                       </h2>
//                       <h3 className="text-sm text-gray-700 font-semibold mt-1">
//                         ₹
//                         {(currItem.card.info.price ||
//                           currItem.card.info.defaultPrice) / 100}
//                       </h3>
//                       {currItem.card.info.description && (
//                         <p className="text-sm text-gray-500 mt-2 leading-snug">
//                           {currItem.card.info.description}
//                         </p>
//                       )}
//                     </div>

//                     {/* Right: Image + Button */}
//                     <div className="flex flex-col items-center w-28">
//                       {currItem.card.info.imageId && (
//                         <img
//                           className="h-24 w-24 object-cover rounded-lg mb-2"
//                           src={CDN_URL + currItem.card.info.imageId}
//                           alt={currItem.card.info.name}
//                         />
//                       )}

//                       {qty > 0 ? (
//                         <div className="flex items-center border border-green-500 rounded-md overflow-hidden">
//                           <button
//                             className="px-2 text-green-600 font-bold text-lg"
//                             onClick={() =>
//                               handleRemoveItem(currItem.card.info.id)
//                             }
//                           >
//                             −
//                           </button>
//                           <span className="px-3 text-sm font-bold">{qty}</span>
//                           <button
//                             className="px-2 text-green-600 font-bold text-lg"
//                             onClick={() => handleAddItem(currItem)}
//                           >
//                             +
//                           </button>
//                         </div>
//                       ) : (
//                         <button
//                           onClick={() => handleAddItem(currItem)}
//                           className="text-green-600 border border-green-500 font-bold py-1 px-6 text-sm rounded-md hover:bg-green-50 transition"
//                         >
//                           ADD +
//                         </button>
//                       )}
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           )}
//         </div>
//       ))}
//     </div>
//   );
// }

// export default RestaurantCategory;













import { useState } from "react";
import { CDN_URL } from "../../utils/constansts";
import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "../../utils/cartSlice";

function RestaurantCategory({ menuData }) {
  const [showIndex, setShowIndex] = useState(null);
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const Allcards =
    menuData?.data?.cards?.[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards;

  const categories = Allcards?.filter(
    (c) =>
      c.card.card?.["@type"] ===
      "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
  );

  const toggleCategory = (index) => {
    setShowIndex(showIndex === index ? null : index);
  };

  const getItemQuantity = (itemId) => {
    const found = cartItems.find((i) => i.card.info.id === itemId);
    return found ? found.quantity : 0;
  };

  const handleAddItem = (item) => {
    dispatch(addItem(item));
  };

  const handleRemoveItem = (itemId) => {
    dispatch(removeItem(itemId));
  };

  return (
    <div className="w-full max-w-4xl flex flex-col mx-auto px-2 sm:px-4 py-6">
      {categories?.map((item, index) => (
        <div
          key={item.card.card.title}
          className="mb-8 border-b-8 border-gray-200 pb-4"
        >
      
          <div
            className="flex justify-between items-center cursor-pointer"
            onClick={() => toggleCategory(index)}
          >
            <h1 className="text-base sm:text-lg font-bold text-gray-800">
              {item.card.card.title} ({item.card.card.itemCards.length})
            </h1>
            <span
              className={`text-lg sm:text-xl font-extrabold transition-transform ${
                showIndex === index ? "rotate-180" : ""
              }`}
            >
              ^
            </span>
          </div>

      
          {showIndex === index && (
            <div className="space-y-6 mt-4">
              {item.card.card.itemCards.map((currItem) => {
                const qty = getItemQuantity(currItem.card.info.id);
                return (
                  <div
                    key={currItem.card.info.id}
                    className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white border border-gray-200 rounded-xl shadow-sm p-3 sm:p-4 hover:shadow-md transition"
                  >
                    
                    <div className="flex-1 sm:pr-4">
                      <h2 className="text-sm sm:text-base font-bold text-gray-900">
                        {currItem.card.info.name}
                      </h2>
                      <h3 className="text-sm text-gray-700 font-semibold mt-1">
                        ₹
                        {(currItem.card.info.price ||
                          currItem.card.info.defaultPrice) / 100}
                      </h3>
                      {currItem.card.info.description && (
                        <p className="text-xs sm:text-sm text-gray-500 mt-2 leading-snug">
                          {currItem.card.info.description}
                        </p>
                      )}
                    </div>

                   
                    <div className="flex flex-col items-center mt-3 sm:mt-0 w-full sm:w-28">
                      {currItem.card.info.imageId && (
                        <img
                          className="h-24 w-24 sm:h-24 sm:w-24 object-cover rounded-lg mb-2"
                          src={CDN_URL + currItem.card.info.imageId}
                          alt={currItem.card.info.name}
                        />
                      )}

                      {qty > 0 ? (
                        <div className="flex items-center border border-green-500 rounded-md overflow-hidden">
                          <button
                            className="px-2 text-green-600 font-bold text-lg"
                            onClick={() =>
                              handleRemoveItem(currItem.card.info.id)
                            }
                          >
                            −
                          </button>
                          <span className="px-3 text-sm font-bold">{qty}</span>
                          <button
                            className="px-2 text-green-600 font-bold text-lg"
                            onClick={() => handleAddItem(currItem)}
                          >
                            +
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleAddItem(currItem)}
                          className="text-green-600 border border-green-500 font-bold py-1 px-6 text-sm rounded-md hover:bg-green-50 transition"
                        >
                          ADD +
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default RestaurantCategory;
