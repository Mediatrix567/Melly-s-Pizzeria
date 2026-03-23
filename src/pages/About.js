import React from "react";
import MultiplePizza from "../assets/multiplepizza.jpg";  
import "../styles/About.css";

function About() {
  return (
    <div className="about">
      
      <div 
        className="aboutTop"
        style={{ backgroundImage: `url(${MultiplePizza})` }}
      >
        <div className="aboutInfo">
          <h1>About Melly's Pizzeria</h1>
          <p>
            Established in 2026, Melly's Pizzeria brings authentic Italian flavors 
            to your table. Family-owned with fresh ingredients daily!
          </p>
          <button className="aboutBtn">Learn More</button>
        </div>
      </div>
      
      <div className="aboutBottom">
        <h2>Why Choose Us?</h2>
        <div className="features">
          <div className="feature">
            <h3>Fresh Ingredients</h3>
            <p>Locally sourced, daily delivery</p>
          </div>
          <div className="feature">
            <h3>Fast Delivery</h3>
            <p>Under 30 minutes guaranteed</p>
          </div>
          <div className="feature">
            <h3>Best Prices</h3>
            <p>Affordable luxury pizza</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;