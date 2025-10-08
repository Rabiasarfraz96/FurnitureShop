import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Navbar.css";

export default function Navbar() {
  const [menuItems, setMenuItems] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8000/api/navbar")
      .then((res) => setMenuItems(res.data))
      .catch((err) => console.error("Navbar load error:", err));
  }, []);

  return (
    <nav className="navbar">
      <div className="logo">Furnire</div>
      <ul className="nav-links">
        {menuItems.map((item, index) => (
          <li key={index}>
            <Link to={item.path}>{item.name}</Link>
          </li>
        ))}
      </ul>
      <div className="icons">
        <i className="fas fa-search"></i>
        <i className="fas fa-user"></i>
        <i className="fas fa-shopping-cart"></i>
      </div>
    </nav>
  );
}
