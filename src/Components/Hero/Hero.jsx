import React from "react";
import "./Hero.css";
import Button from "../Button";

const Hero = () => {
  return (
    <div className="heroContainer">
      <div className="microsoft">
        <p>MICROSOFT DYNAMIC 365</p>
        <h1>
          The new era of AI-
          <br />
          powered business
        </h1>
        <p>Adapt and innovate with agentic CRM and ERP business application</p>

        <div className="Buttonholder">
          <Button
            text="See Plans and Pricing"
            style={{
              padding: "16px 20px",
              border: "none",
              color: "white",
              backgroundColor: "#2A446F",
              borderRadius: "8px",
            }}
          />
          <Button
            text="Try for Free"
            style={{
              padding: "16px 25px",
              border: "3px solid #2A446F",
              color: "#2A446F",
              borderRadius: "8px",
            }}
          />
        </div>
      </div>
      <div className="imageside">
        <img src="https://i.postimg.cc/3x6WZ9cX/Screenshot-(105).png" alt="" />
      </div>
    </div>
  );
};

export default Hero;
