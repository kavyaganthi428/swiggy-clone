import React, { useContext, useState } from "react";
import { DataContext } from "../utils/DataContext";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Header() {
  const { data } = useContext(DataContext);
  const [menuOpen, setMenuOpen] = useState(false);

const cartItems = useSelector((state) => state.cart.items);
  return (
    <header className="w-full shadow-md sticky top-0 bg-white z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/">
          <img
            className="h-12 md:h-16 object-contain"
            src="https://upload.wikimedia.org/wikipedia/commons/1/13/Swiggy_logo.png"
            alt="Swiggy Logo"
          />
        </Link>

        
        <nav className="hidden md:flex items-center gap-8 text-gray-700 text-sm font-medium">
          <Link to="/" className="hover:text-orange-500 transition">Home</Link>
          <Link to="/search" className="hover:text-orange-500 transition">
            <i className="fa-solid fa-magnifying-glass mr-1" /> Search
          </Link>
          <Link to="/offers" className="hover:text-orange-500 transition">Offers</Link>
          <Link to="/cart" className="font-extrabold hover:text-orange-500 transition">
  Cart ({cartItems.length} items)
</Link>

        </nav>

       
        <div className="md:hidden text-2xl text-gray-700" onClick={() => setMenuOpen(!menuOpen)}>
          <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`}></i>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white px-4 pb-4 shadow-md">
          <ul className="flex flex-col gap-3 text-gray-700 font-medium text-base">
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/search" onClick={() => setMenuOpen(false)}>
              <i className="fa-solid fa-magnifying-glass mr-1" /> Search
            </Link>
            <Link to="/offers" onClick={() => setMenuOpen(false)}>Offers</Link>
            <Link to="/cart" onClick={() => setMenuOpen(false)} className="font-bold">Cart({cartItems.length}Items)</Link>
          </ul>
        </div>
      )}
    </header>
  );
}

export default Header;
