import React from "react";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center p-4">
      <div className="logo font-bold text-xl text-yellow-500">FURNIRE</div>
      <ul className="flex gap-6 text-white">
        <li className="text-yellow-500">HOME</li>
        <li>SHOP</li>
        <li>PRODUCTS</li>
        <li>SPECIAL OFFERS</li>
        <li>ABOUT US</li>
        <li>BLOG</li>
        <li>CONTACT</li>
      </ul>
      <div className="flex gap-4 text-white">
        <span>🔍</span>
        <span>👤</span>
        <span>🛒</span>
      </div>
    </nav>
  );
};

export default Navbar;
