import React from 'react'

export default function Status({items}) {
  if (!items.length) return <p className='bg-amber-700 text-center !py-12'>start Adding some Itema to your packing list 🚀 </p>
  const numItems=items.length 
  const numPacked=items.filter(el=> el.packed ).length 
  const percentage = +Math.round(numPacked / numItems * 100)
  return (
    <div className='bg-amber-700 text-center !py-12'><em>{percentage === 100 ? `you got everything! Ready to go ✈️`: `You have ${numItems} items on your list,and already packed ${numPacked} (${percentage}%)`} </em>
     </div>
  )
}
 