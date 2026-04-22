import React, { useState } from "react";

export default function Counter() {
    const [step,setStep]=useState(0)
    const [count,setCount]=useState(0)
    const date = new Date()
    date.setDate(date.getDate() + count)
    console.log(date.getDate(),'yahia')  
  return (
    <div>
      <div className="div flex gap-1">
        <button className="w-12 rounded-2xl border-1" onClick={()=>{setStep(s=>s-1)}}>-</button>
        <h1>step : {step}</h1>
        <button className="w-12 rounded-2xl border-1"  onClick={()=>{setStep(s=>s+1)}}>+</button>
      </div>
      <div className="div flex gap-1 ">
        <button className="w-12 rounded-2xl border-1" onClick={()=>{setCount(c=>c - step)}}>-</button>
        <h1>counter : {count}</h1>
        <button className="w-12 rounded-2xl border-1" onClick={()=>{setCount(c=>c + step)}}>+</button>
      </div>

      <h2><span>{count === 0 ? 'Today Is ' : count > 0 ? `${count } days from today is ` : `${Math.abs(count)} days ago was ` }</span>{date.toDateString()}</h2>

    </div>
  );
}
