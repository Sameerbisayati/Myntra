import React from "react";
import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { IoBag } from "react-icons/io5";
import { useSelector } from "react-redux";
function Header() {
let bag=useSelector((store)=>store.bag)


  return (
    <div>
      <header>
        <div class="logo_container">
          <Link to="/">
            <img
              class="myntra_home"
              src="images/myntra_logo.webp"
              alt="Myntra Home"
            />
          </Link>
        </div>
        <nav class="nav_bar">
          <a href="#">Men</a>
          <a href="#">Women</a>
          <a href="#">Kids</a>
          <a href="#">Home & Living</a>
          <a href="#">Beauty</a>
          <a href="#">
            Studio <sup>New</sup>
          </a>
        </nav>

        <div class="action_bar">
          <div class="action_container">
            <CgProfile />
            <span class="action_name">Profile</span>
          </div>

          <div class="action_container">
            <FaHeart />
            <span class="action_name">Wishlist</span>
          </div>

          <Link class="action_container" to="/bag">
            <IoBag />
            <span class="action_name">Bag</span>
            <span class="bag-item-count">{bag.length}</span>
          </Link>
        </div>
      </header>
    </div>
  );
}

export default Header;
