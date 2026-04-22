import React, { useState } from "react";

export default function Lists({ items, deleteItem, togglePacked,removeList }) {
  if (items.length === 0) return <p className="bg-amber-600 text-center !py-12">nothing</p>
  const [sortedBy, setSortedBy] = useState("input");
  let sortedItem;
  if (sortedBy === 'input')  sortedItem = items
  if (sortedBy === 'description')  sortedItem = items.slice().sort((a,b)=>a.description.localeCompare(b.description))
  if (sortedBy === 'packed')   sortedItem = items.slice().sort((a,b)=>Number(a.packed) - Number(b.packed))
 
  return (
    <div className="bg-blue-500 ">
      <ul className="flex justify-center gap-[20px] !py-12 bg-amber-300 flex-row">
        {sortedItem.map((item, index) => (
          <li key={item.id} className={`${item.packed ? "line-through" : ""}`}>
            <input
              type="checkbox"
              checked={item.packed}
              onChange={() => {
                togglePacked(item.id);
              }}
            />{" "}
            <span>{item.quantity}</span>
            {item.description}{" "}
            <button
              className="bg-red-600 !px-3 h-fit text-2xl rounded-2xl"
              onClick={() => {
                deleteItem(item.id);
              }}
            >
              x
            </button>
          </li>
        ))}
      </ul>
      <div className="bg-blue-600 flex justify-center">
        <select
          value={sortedBy}
          onChange={(e) => {
            setSortedBy(e.target.value);
          }}
        >
          <option value="input">Sort By input</option>
          <option value="description">Sort By description</option>
          <option value="packed">Sort By packed</option>
        </select>
        <button onClick={removeList}>Clear List</button>
      </div>
    </div>
  );
}
