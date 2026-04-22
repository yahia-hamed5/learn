import React from 'react'

export default function Percentage({id,children,onSelected,percentage}) {
  return (
    <div>
        <label htmlFor={id}>{children}</label>
        <select  id={id} value={percentage} onChange={e=>onSelected(Number(e.target.value))} >
            <option value="0">Dissatisfied (0%)</option>
            <option value="5">It was oky (5%)</option>
            <option value="10">It was good (10%)</option>
            <option value="20">Absolutely amazing! (20%)</option>
        </select>
    </div>
  )
}
