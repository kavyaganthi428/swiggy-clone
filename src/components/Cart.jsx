// import React from "react";
// import { CDN_URL } from "../utils/constansts";
// import { useSelector, useDispatch } from "react-redux";
// import {
//   clearCart,
//   removeItem,
//   increaseQuantity,
//   decreaseQuantity,
// } from "../utils/cartSlice"; 

// function formatPriceRaw(val) {
//   if (val == null) return "—";
//   const n = Number(val);
//   if (Number.isNaN(n)) return val;
//   return n >= 1000 ? `₹${(n / 100).toFixed(2)}` : `₹${n.toFixed(2)}`;
// }
// function parseCostForTwo(val) {
//   if (val == null) return 0;
  
//   if (typeof val === "number") return val; // Already a number
  
//   // If string like "₹300 for two"
//   const num = parseFloat(val.replace(/[^0-9.]/g, ""));
//   return isNaN(num) ? 0 : num;
// }


// export default function Cart() {
//   const dispatch = useDispatch();
//   const cartItems = useSelector((s) => s.cart.items || []);

//   const grandTotal = cartItems.reduce((acc, it) => {
//     const rawPrice = Number(
//       it.card?.info?.price ?? it.card?.info?.defaultPrice ?? 0
//     );
//     const unit = rawPrice >= 1000 ? rawPrice / 100 : rawPrice;
//     const qty = Number(it.quantity || 1);
//     return acc + unit * qty;
//   }, 0);

//   if (cartItems.length === 0) {
//     return (
//       <h2 className="text-center text-lg font-semibold text-gray-600 mt-10">
//         🛒 No Items Found In Cart
//       </h2>
//     );
//   }


//   console.log("Cart Items",cartItems)


//   return (
//     <div className="max-w-4xl mx-auto mt-6">
//       {cartItems.map((currItem) => {
//         const id =
//           currItem.card?.info?.id ?? currItem.id ?? currItem.card?.info?.name;
//         const name = currItem.card?.info?.name ?? "Item";
//         const raw = Number(
//           currItem.card?.info?.price ?? currItem.card?.info?.defaultPrice?? parseCostForTwo(currItem.costForTwo/2) ?? 0
//         );
//         const unitPrice = raw >= 1000 ? raw / 100 : raw;
//         const qty = currItem.quantity || 1;

//         return (
//           <div
//             key={id}
//             className="flex flex-col md:flex-row justify-between items-center border-2 border-gray-300 rounded-lg shadow-sm m-4 p-4 hover:shadow-md transition"
//           >
//             <div className="flex-1 pr-4">
//               <h2 className="font-extrabold text-lg">{name}</h2>
//               <h2 className="font-semibold text-gray-700">
//                 Unit: {formatPriceRaw(raw)}
//               </h2>
//               <h2 className="text-sm text-gray-600">
//                 Category: {currItem.card?.info?.category ?? "—"}
//               </h2>
//               {currItem.card?.info?.description && (
//                 <p className="text-sm text-gray-700 mt-1">
//                   {currItem.card.info.description}
//                 </p>
//               )}
//               <p className="mt-2 font-semibold">
//                 Item total: ₹{(unitPrice * qty).toFixed(2)}
//               </p>
//             </div>

//             <div className="flex items-center gap-4 mt-4 md:mt-0">
//               <img
//                 className="h-24 w-24 object-cover rounded"
//                 src={CDN_URL + currItem.card?.info?.imageId}
//                 alt={name}
//               />

//               <div className="flex flex-col items-center">
//                 <div className="flex items-center gap-2">
//                   <button
//                     onClick={() => dispatch(decreaseQuantity(id))}
//                     className="bg-gray-200 px-3 py-1 rounded-full hover:bg-gray-300"
//                   >
//                     −
//                   </button>
//                   <span className="font-semibold">{qty}</span>
//                   <button
//                     onClick={() => dispatch(increaseQuantity(id))}
//                     className="bg-gray-200 px-3 py-1 rounded-full hover:bg-gray-300"
//                   >
//                     +
//                   </button>
//                 </div>

//                 <button
//                   onClick={() => dispatch(removeItem(id))}
//                   className="bg-red-300 px-3 py-2 m-4 rounded-2xl hover:bg-red-400"
//                 >
//                   Remove
//                 </button>
//               </div>
//             </div>
//           </div>
//         );
//       })}

//       <div className="flex justify-between items-center mt-4 p-4">
//         <div className="text-xl font-bold">
//           Grand total: ₹{grandTotal.toFixed(2)}
//         </div>
//         <div>
//           <button
//             onClick={() => dispatch(clearCart())}
//             className="bg-red-600 text-white px-6 py-2 rounded-2xl hover:bg-red-500"
//           >
//             Clear Cart
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }



























import React from "react";
import { CDN_URL } from "../utils/constansts";
import { useSelector, useDispatch } from "react-redux";
import {
  clearCart,
  removeItem,
  increaseQuantity,
  decreaseQuantity,
} from "../utils/cartSlice"; 

// Format number into ₹ format
function formatPrice(val) {
  if (val == null) return "—";
  const n = Number(val);
  if (Number.isNaN(n)) return val;
  return `₹${n.toFixed(2)}`;
}


export default function Cart() {
  const dispatch = useDispatch();
  const cartItems = useSelector((s) => s.cart.items || []);

  // Calculate grand total
  const grandTotal = cartItems.reduce((acc, it) => {
    let rawPrice =
      it.card?.info?.price ??
      it.card?.info?.defaultPrice;

    rawPrice = Number(rawPrice);
    if (rawPrice >= 1000) rawPrice = rawPrice / 100; // Convert paise to ₹

    const qty = Number(it.quantity || 1);
    return acc + rawPrice * qty;
  }, 0);

  if (cartItems.length === 0) {
    return (
      <h2 className="text-center text-lg font-semibold text-gray-600 mt-10">
        🛒 No Items Found In Cart
      </h2>
    );
  }

  console.log("Cart Items", cartItems);

  return (
    <div className="max-w-4xl mx-auto mt-6">
      {cartItems.map((currItem) => {
        const id =
          currItem.card?.info?.id ??
          currItem.id ??
          currItem.card?.info?.name;

        const name = currItem.card?.info?.name ?? "Item";

        let rawPrice =
          currItem.card?.info?.price ??
          currItem.card?.info?.defaultPrice ;

        rawPrice = Number(rawPrice);
        if (rawPrice >= 1000) rawPrice = rawPrice / 100;

        const qty = currItem.quantity || 1;

        return (
          <div
            key={id}
            className="flex flex-col md:flex-row justify-between items-center border-2 border-gray-300 rounded-lg shadow-sm m-4 p-4 hover:shadow-md transition"
          >
            <div className="flex-1 pr-4">
              <h2 className="font-extrabold text-lg">{name}</h2>
              <h2 className="font-semibold text-gray-700">
                Unit: {formatPrice(rawPrice)}
              </h2>
              <h2 className="text-sm text-gray-600">
                Category: {currItem.card?.info?.category ?? "—"}
              </h2>
              {currItem.card?.info?.description && (
                <p className="text-sm text-gray-700 mt-1">
                  {currItem.card.info.description}
                </p>
              )}
              <p className="mt-2 font-semibold">
                Item total: {formatPrice(rawPrice * qty)}
              </p>
            </div>

            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <img
                className="h-24 w-24 object-cover rounded"
                src={CDN_URL + currItem.card?.info?.imageId}
                alt={name}
              />

              <div className="flex flex-col items-center">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => dispatch(decreaseQuantity(id))}
                    className="bg-gray-200 px-3 py-1 rounded-full hover:bg-gray-300"
                  >
                    −
                  </button>
                  <span className="font-semibold">{qty}</span>
                  <button
                    onClick={() => dispatch(increaseQuantity(id))}
                    className="bg-gray-200 px-3 py-1 rounded-full hover:bg-gray-300"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => dispatch(removeItem(id))}
                  className="bg-red-300 px-3 py-2 m-4 rounded-2xl hover:bg-red-400"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        );
      })}

      <div className="flex justify-between items-center mt-4 p-4">
        <div className="text-xl font-bold">
          Grand total: {formatPrice(grandTotal)}
        </div>
        <div>
          <button
            onClick={() => dispatch(clearCart())}
            className="bg-red-600 text-white px-6 py-2 rounded-2xl hover:bg-red-500"
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
}
