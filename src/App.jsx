import React, { useState } from "react";
import "./assets/style/app.scss";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Home";
import Products from "./products";
import Product from "./Product";
import Counter from "./Counter";
import Logo from "./Logo";
import Forms from "./Forms";
import Status from "./Status";
import Lists from "./Lists";
import Sort from "./Sort";
import TipCalcolator from "./tip-calcolator/TipCalcolator";
import Final from "./nSplit/Final";

export default function App() {
  const [items, setItems] = useState([]);
  const addItem = (item) => {
    setItems((prev) => [...prev, item]);
  };
  const removeItem =(id)=>{
    setItems((items)=>items.filter((item)=>item.id!==id))
  }
  const togglePacked = (id) =>{
    setItems(items=>items.map(el=>el.id === id ? {...el,packed:!el.packed} : el))
  }
  const onRemove= ()=>{
    setItems([])
  }
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' >
          <Route index  element={<Home/>} />
          <Route path='products'>
            <Route index element={<Products/>} />
            <Route path='product/:product_id'  element={<Product />} />
          </Route>
          <Route path="tip-calcolator" element={ <TipCalcolator />} />
          <Route path="nsplit" element={ <Final/>} />
        </Route>
      </Routes>
    </BrowserRouter>
    // <Counter />
    // <div>
    //   <Logo />
    //   <Forms onAddItem={addItem}/>
    //   <Lists items={items} onSetItems={setItems} togglePacked={togglePacked} deleteItem={removeItem} removeList={onRemove} />
    //   <Status items={items} />
    //   <Sort />
    // </div>
    // <div></div>
  );
}
