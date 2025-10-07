import React from "react";
import "./Footer.css";
import { assets } from "../../../../../pages_image/assets/frontend_assets/assets";
const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
            <img src={assets.logo} alt="" />
            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Suscipit ut assumenda maiores ipsa placeat ipsum error facere ex doloribus totam, mollitia, eveniet vitae voluptas, veritatis aspernatur cumque sint et delectus.</p>
            <div className="footer-social-icons">
                <img src={assets.facebook_icon} alt="" />
                <img src={assets.twitter_icon} alt=""/>
                <img src={assets.linkedin_icon} alt=""/>
            </div>
      </div>
      <div className="food-content-center">
        <h2 className="center-gap">Company</h2>
        <ul>
            <li>Home</li>
            <li>About us</li>
            <li>delivery</li>
            <li>Privacy policy</li>
        </ul>
      </div>
      <div className="footer-content-right">
            <h2>Get In Touch</h2>
            <ul>
                <li>+91 7734523455</li>
                <li>contant@tomato.com</li>
            </ul>
      </div>
    </div>
    <hr/>
    <p className="Footer-copyright">Copyright 2025 @ Makefood.com - All copy reserved.</p>
    </div>
  );
};

export default Footer;
