import React, { useState } from 'react'

export default function Forms({onAddItem}) {
    const [description,setDescription]=useState('')
    const [quantity,setQuantity]=useState(1)
    const handelForm = (e)=>{
        e.preventDefault()
        if (!description) return
        const item = {description , quantity , packed:false , id :Date.now()}
        console.log(item)
        onAddItem(item)
        setDescription('')
        setQuantity(1)
    }
    const handerDesc=(e)=>{
        setDescription(e.target.value)
    }
    const handelQuantity= (e)=>{
       setQuantity(e.target.value)
    }

  return (
    <form className='flex  gap-3 bg-amber-800 justify-center !py-10 text-2xl' onSubmit={handelForm}>
        <h2>what do you need for your  😍 trip </h2>
        <select  className='!px-8 rounded-[8px] bg-amber-100' value={quantity} onChange={handelQuantity}>
            {Array.from({length : 20},(_,i)=> i + 1).map(el => <option key={el} value={el} >{el}</option>)}
        </select>    
         <input className='rounded-[8px] bg-amber-100' type="text" value={description}  onChange={handerDesc} placeholder='Item...' />
         <button type='submit' className='bg-green-300 rounded-[8px] !px-8'>Add</button>
    </form>
  )
}
