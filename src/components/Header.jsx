
import React from "react";
import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { IoBag } from "react-icons/io5";
import { useSelector } from "react-redux";

function Header() {
  const bag = useSelector((store) => store.bag);

  return (
    <header className="main-header">
      <div className="logo_container">
        <Link to="/">
          <img
            className="myntra_home"
            src="/images/myntra_logo.webp"
            alt="Myntra Home"
          />
        </Link>
      </div>

      <nav className="nav_bar">
        <a href="#">Men</a>
        <a href="#">Women</a>
        <a href="#">Kids</a>
        <a href="#">Home & Living</a>
        <a href="#">Beauty</a>
        <a href="#">Studio <sup>New</sup></a>
      </nav>

      <div className="action_bar">
        <div className="action_container">
          <CgProfile />
          <span className="action_name">Profile</span>
        </div>

        <div className="action_container">
          <FaHeart />
          <span className="action_name">Wishlist</span>
        </div>

        <Link className="action_container bag-action" to="/bag">
          <IoBag />
          <span className="action_name">Bag</span>
          <span className="bag-item-count">{bag.length}</span>
        </Link>
      </div>
    </header>
  );
}

export default Header;
