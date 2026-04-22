import React from 'react'

export default function BillInput({bill , onBill}) {
  return (
    <div>
        <label htmlFor="bill-input">How much was the bill?</label>
        <input type="text" id='bill-input' placeholder='Bill value' value={bill} onChange={e=>onBill(Number( e.target.value))} />
    </div>
  )
}
