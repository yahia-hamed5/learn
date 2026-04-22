import React from "react";

export default function ProductCard(props) {
  return (
    <div className="product " style={{ border: "1px solid black" }}>
      <img src={props.image} alt="" />
      <p>{props.name}</p>
      <p>{props.price}</p>
      <button onClick={props.showOne}>go</button>
    </div>
  );
}
