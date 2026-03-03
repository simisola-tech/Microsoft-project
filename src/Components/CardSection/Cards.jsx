import React from "react";
import "./Cards.css";
import {product} from "../CardSection/CardsArr"


const Cards = () => {
  return (
    <div className="CardContainer">
      <div className="cardText">
        <small>OVERVIEW</small>
        <h1>Transform how work gets done with AI agents</h1>
        <small>
          Connect teams, processes, and data across your entire organization to
          create exceptional customer experiences and operational agility.
        </small>
      </div>
      <div className="cardHolder">
        {product.map((item) => (
          <div className="cards" key={item.id}>
            <img src={item.image} />
            <h3>{item.text}</h3>
            <p>{item.word}</p>
            <h4>{item.simi}</h4>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cards;
