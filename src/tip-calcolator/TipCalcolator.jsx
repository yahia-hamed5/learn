import React, { useState } from "react";
import BillInput from "./BillInput";
import Percentage from "./Percentage";
import Output from "./Output";
import Reset from "./Reset";

export default function TipCalcolator() {
  const [bill, setBill] = useState(0);
  const [percentSelectOne, usePercentOne] = useState(0);
  const [percentSelectTwo, usePercentTwo] = useState(0);
  const tip = bill * ((percentSelectOne + percentSelectTwo) / 2 / 100);
  function handeleReset() {
    setBill("");
    usePercentOne(0);
    usePercentTwo(0);
  }
  return (
    <div>
      <BillInput bill={bill} onBill={setBill} />
      <Percentage
        id="select-1"
        percentage={percentSelectOne}
        onSelected={usePercentOne}
      >
        How did you like the service?
      </Percentage>
      <Percentage
        id="select-2"
        percentage={percentSelectTwo}
        onSelected={usePercentTwo}
      >
        How did your friend like the service?
      </Percentage>
      {bill > 0  && (
        <>
          <Output bill={bill} tip={tip} />
          <Reset onReset={handeleReset} />
        </>
      )}
    </div>
  );
}
