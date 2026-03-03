import React from "react";
import "./Header.css";
import Button from "./Button";

const Header = () => {
  return (
    <div className="headerContainer">
      <div className="left">
        <img src="https://uhf.microsoft.com/images/microsoft/RE1Mu3b.png" alt="" />
        |
        <h4>Dynamic 365</h4>
        <ul>
          <li>Explore <select id="list"></select></li>
          <li>Products <select id="list"></select></li>
          <li>Pricing</li>
          <li>Resources <select id="list"></select></li>
          <li>Partners <select id="list"></select></li>
          <li>Support <select id="list"></select></li>
        </ul>
      </div>
      <div className="right">
        <p>Contact us</p>
        <Button
          text="Try for Free"
          style={{
            padding: "10px 25px",
            border: "none",
            color: "white",
            backgroundColor : "black",
          }}
        />
        <Button text="Sign In" style={{
            padding: "10px 15px",
            border: "1px solid black",
            color: "black",
          }} />
      </div>
    </div>
    
  );
};

export default Header;
